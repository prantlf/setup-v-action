if (typeof global.crypto !== 'object') {
  global.crypto = {}
}
if (typeof global.crypto.getRandomValues !== 'function') {
  global.crypto.getRandomValues = getRandomValues
}

import { basename, join, resolve } from 'node:path'
import * as core from '@actions/core'
import { exec } from '@actions/exec'
import * as io from '@actions/io'
import * as httpm from '@actions/http-client'
import * as tc from '@actions/tool-cache'
import { access, chmod, copyFile, readFile, symlink } from 'node:fs/promises'
import MersenneTwister from 'mersenne-twister'
import { spawn } from 'node:child_process'

const __dirname = import.meta.dirname;

const { arch, platform } = process

const twister = new MersenneTwister(Math.random() * Number.MAX_SAFE_INTEGER)
function getRandomValues(dest) {
  for (let i = dest.length; --i >= 0;) {
    dest[i] = Math.floor(twister.random() * 256)
  }
  return dest
}

const exists = file => access(file).then(() => true, () => false)

const { env } = process
const mock = !!env.MOCK
let { GITHUB_WORKSPACE: workspace, GITHUB_TOKEN: envToken } = env

async function request(token, path) {
  const http = new httpm.HttpClient()
  const url = `https://api.github.com/repos/vlang/v/${path}`
  core.info(`Get ${url}`)
  const res = await http.get(url, {
		Accept: 'application/json',
		Authorization: `Bearer ${token}`,
    'User-Agent': 'prantlf/setup-v-action',
    'X-GitHub-Api-Version': '2022-11-28'
	})
  if (res.message.statusCode !== 200) {
    const err = new Error(`GET ${url} failed: ${res.message.statusCode} ${res.message.statusMessage}`)
    err.response = res
    throw err
  }
  return JSON.parse(await res.readBody())
}

function delay() {
  const delay = (5 + 5 * Math.random()) * 1000
  core.info(`Wait ${delay} ms before trying again`)
  return new Promise(resolve => setTimeout(resolve, delay))
}

async function retry(action) {
  for (let attempt = 0;;) {
    try {
      return await action()
    } catch (err) {
      if (++attempt === 3) throw err
      core.warning(err)
    }
    await delay()
  }
}

async function requestSafely(token, path, enableRetry) {
  if (mock) {
    const file = join(__dirname, `../test/mock/${path}.json`)
    core.info(`Load ${file}`)
    return JSON.parse(await readFile(file))
  }
  return enableRetry ? retry(() => request(token, path)) : request(token, path)
}

async function getTagOrBranch(token, name) {
  try {
    const result = await getTag(token, name)
    return result
  } catch (err) {
    core.debug(`getting annotated tag failed: ${err.message}`)
    core.debug(`trying branch...`)
    const result = await getBranch(token, name)
    return result
  }
}

async function getTag(token, name) {
  const { object } = await requestSafely(token, `git/refs/tags/${name}`, false)
  let { sha } = object
  try {
    const { object } = await requestSafely(token, `git/tags/${sha}`, false)
    sha = object.sha
  } catch (err) {
    core.debug(`getting annotated tag failed: ${err.message}`)
  }
  const { commit } = await requestSafely(token, `commits/${sha}`, true)
  const { date } = commit.author
  core.debug(`tag ${name} resolved to ${sha} from ${date}`)
  return { name, sha, date }
}

async function getBranch(token, name) {
  const { commit } = await requestSafely(token, `branches/${name}`, true)
  const { sha, commit: details } = commit
  const { date } = details.author
  core.debug(`branch ${name} resolved to ${sha} from ${date}`)
  return { name, sha, date }
}

const platformSuffixes = {
  darwin: 'macos',
  linux: 'linux',
  win32: 'windows'
}

const archSuffixes = {
  arm64: 'arm64',
  riscv64: 'riscv64',
  x64: 'x86_64'
}

async function getRelease(token, type, check, number) {
  const platformSuffix = platformSuffixes[platform]
  const archivePlat = `v_${platformSuffix}.zip`
  const archSuffix = archSuffixes[arch]
  const archivePlatArch = `v_${platformSuffix}_${archSuffix}.zip`
  const releases = await requestSafely(token, 'releases', true)
  core.debug(`${releases.length} releases found`)
  for (let release of releases) {
    let { tag_name: tagName, target_commitish: sha, created_at: date, assets } = release
    core.debug(`Check tag ${tagName}`)
    if (number ? tagName === number : check.test(tagName)) {
      for (const { name, browser_download_url } of assets) {
        core.debug(`Check asset ${name}`)
        if (name === archivePlat || name === archivePlatArch) {
          let shaText = '';
          if (sha.length < 40) {
            ({ sha, date } = await getTagOrBranch(token, tagName))
            shaText = ` with sha ${sha}`;
          }
          core.debug(`release points to ${tagName}${shaText} from ${date} at ${browser_download_url}`)
          return { name, sha, date, url: browser_download_url }
        }
      }
      core.debug(`Neither ${archivePlat} nor ${archivePlatArch} type found for ${number ? number : type}`)
      return
    }
  }
  core.debug(`No ${number ? number : type} found`)
}

async function getCommit(token, sha) {
  const { commit } = await requestSafely(token, `commits/${sha}`, true)
  const { date } = commit.author
  core.debug(`commit is ${sha} from ${date}`)
  return { name: 'commit', sha, date }
}

const semantic = /^v?\d+\.\d+\.\d+$/
const versionGetters = {
  master: token => getBranch(token, 'master'),
  weekly: token => getRelease(token, 'weekly', /^weekly\.\d+\.\d+$/),
  latest: token => getRelease(token, 'release', semantic)
}

function resolveVersion(token, version) {
  const getVersion = versionGetters[version]
  if (getVersion) return getVersion(token)
  if (semantic.test(version)) return getRelease(token, 'release', semantic, version)
  return version.length < 40 ? getTagOrBranch(token, version) : getCommit(token, version)
}

async function getVersion(exePath) {
  if (mock && platform !== 'win32') {
    const path = join(__dirname, '../package.json')
    core.info(`Inspect ${path}`)
    const { version } = JSON.parse(await readFile(path))
    return version
  }

  let out
  try {
    await exec(exePath, ['version'], {
      listeners: {
        stdout: data => {
          out = out ? Buffer.concat([out, data]) : data
        }
      }
    })
  } catch (err) {
    core.debug(`getting version failed: ${err.message}`)
    core.debug(`trying the earlier -V argument...`)
    await exec(exePath, ['-V'], {
      listeners: {
        stdout: data => {
          out = out ? Buffer.concat([out, data]) : data
        }
      }
    })
  }
  const version = out.toString().trim()
  core.debug(`version is "${version}"`)
  return version
}

async function extractZipWithDitto(file, dest) {
  const unzipPath = await io.which('ditto', true)
  const args = ['-x', '-k', file, dest]
  if (core.isDebug()) {
    args.unshift('-V')
  }
  await exec(`"${unzipPath}"`, args)
}

async function extractZip(file, dest) {
  if (platform === 'darwin') {
    await extractZipWithDitto(file, dest)
  } else {
    await tc.extractZip(file, dest)
  }
}

async function install(sha, url, useCache, forceBuild)  {
  const ssha = sha.substring(0, 7)
  const exeDir = join(workspace, `../v-${ssha}`)
  let exe = 'v'
  if (platform === 'win32') exe += '.exe'
  const exePath = join(exeDir, exe)
  core.debug(`V compiled at ${exePath}`)

  let usedCache = true
  let wasBuilt = false

  if (useCache && await exists(exePath)) {
    core.info(`${exePath} found on disk`)
  } else {
    const version = `0.0.0-${ssha}`
    let cacheDir = useCache && tc.find('v', version)

    if (cacheDir) {
      core.info(`${cacheDir} found in cache`)
    } else {
      usedCache = false
      const pkgDir = join(workspace, `../v-${sha}`)
      core.debug(`package directory is ${pkgDir}`)
      let archive

      try {
        const [exist_pkg, exist_exe] = await Promise.all([
          exists(pkgDir), exists(exeDir)
        ])
        const rm_dirs = []
        if (exist_pkg) rm_dirs.push(io.rmRF(pkgDir))
        if (exist_exe) rm_dirs.push(io.rmRF(exeDir))
        if (rm_dirs.length > 0) await Promise.all(rm_dirs)

        let extractDir, contentDir
        if (forceBuild) url = undefined
        if (url) {
          extractDir = pkgDir
          contentDir = `${pkgDir}/v`
        } else {
          wasBuilt = true
          url = `https://github.com/vlang/v/archive/${sha}.zip`
          extractDir = join(workspace, '..')
          contentDir = pkgDir
        }

        core.info(`Download ${url}`)
        if (mock) {
          const dir = join(__dirname, '../test/tmp')
          const name = basename(url)
          await io.mkdirP(dir)
          const source = join(__dirname, `../test/mock/assets/${name}`)
          core.info(`Copy ${source}`)
          archive = join(dir, name)
          await copyFile(source, archive)
        } else {
          archive = await retry(() => tc.downloadTool(url))
        }

        core.debug(`extract ${archive} to ${extractDir}`)
        await extractZip(archive, extractDir)

        if (wasBuilt) {
          core.info(`Move ${contentDir} to ${exeDir} before building`)
          try {
            await io.mv(contentDir, exeDir)
            contentDir = exeDir
          } catch (err) {
            await io.rmRF(exeDir)
            throw err
          }
        }

        if (mock && platform !== 'win32') {
          const exeOrigin = join(contentDir, 'v')
          core.info(`Make ${exeOrigin} executable`)
          await chmod(exeOrigin, 0o755)
        }

        if (wasBuilt) {
          try {
            if (platform !== 'win32') {
              core.debug(`execute make in ${contentDir}`)
              await exec('make', [], { cwd: contentDir })
            } else {
              const make = await exists(join(contentDir, 'makev.bat'))
                ? 'makev.bat'
                : 'make.bat'
              core.debug(`execute ${make} in ${contentDir}`)
              await exec2(make, { cwd: contentDir, shell: true })
            }
          } catch (err) {
            await io.rmRF(exeDir)
            throw err
          }
        } else if (platform !== 'win32') {
          await io.mkdirP(exeDir)
          core.info(`Populate ${exeDir} with needed files from ${contentDir}`)
          try {
            await Promise.all([
              [join(contentDir, exe), exePath],
              [join(contentDir, 'v.mod'), join(exeDir, 'v.mod')],
              [join(contentDir, 'cmd'), join(exeDir, 'cmd')],
              [join(contentDir, 'thirdparty'), join(exeDir, 'thirdparty')],
              [join(contentDir, 'vlib'), join(exeDir, 'vlib')],
              [join(contentDir, 'GNUmakefile'), join(exeDir, 'GNUmakefile')],
              [join(contentDir, 'Makefile'), join(exeDir, 'Makefile')],
              [join(contentDir, 'makev.bat'), join(exeDir, 'makev.bat')]
            ].map(([src, dst]) => io.mv(src, dst)))
          } catch (err) {
            await io.rmRF(exeDir)
            throw err
          }
        } else {
          core.info(`Populate ${exeDir} with all files from ${contentDir}`)
          await io.mv(contentDir, exeDir)
        }

        try {
          if (useCache) {
            core.debug(`cache ${exeDir} with v ${version}`)
            cacheDir = await tc.cacheDir(exeDir, 'v', version)
            core.info(`Cached ${cacheDir}`)
          }
        } catch (err) {
          core.debug(`remove ${exeDir}`)
          await io.rmRF(exeDir)
          throw err
        }
      } finally {
        core.debug(`remove ${pkgDir}${archive ? ` and ${archive}` : ''}`)
        await Promise.all([
          io.rmRF(pkgDir),
          archive && io.rmRF(archive)
        ])
      }
    }

    if (!(await exists(exePath))) {
      if (await exists(exeDir)) {
        core.debug(`remove ${exeDir}`)
        await io.rmRF(exeDir)
      }
      core.info(`Link ${exeDir}`)
      await symlink(cacheDir, exeDir, 'junction')
    }
  }

  return { exeDir, exePath, usedCache, wasBuilt }
}

async function dependencies(exePath, globalDeps, modulesDir)  {
  let manifest
  try {
    const vmod = join(workspace, 'v.mod')
    core.info(`Check ${vmod}`)
    manifest = await readFile(vmod, 'utf8')
  } catch (err) {
    if (err.code !== 'ENOENT') throw err
    core.info('No module manifest found')
    return
  }
  if (/dependencies\s*:/.test(manifest) && !/dependencies\s*:\s*\[\s*\]/.test(manifest)) {
    const params = ['install']
    if (core.isDebug()) {
      core.debug(`Current working directory: ${process.cwd()}`)
      params.unshift('-v')
    }
    const options = {}
    if (!globalDeps) {
      let modules = modulesDir || 'modules'
      if (!modulesDir && await exists('src')) modules = join('src', modules)
      options.env = { ...process.env, VMODULES: modules }
    }
    await exec(exePath, params, options)
  } else {
    core.info('No dependencies found')
  }
}

function exec2(command, args, options) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, options)
      .on('error', reject)
      .on('exit', code => code ? reject(new Error(`${command} exited with ${code}`)) : resolve());
    child.stdout.on('data', data => process.stdout.write(data.toString()));
    child.stderr.on('data', data => process.stderr.write(data.toString()));
  })
}

async function run() {
  const version = core.getInput('version')
  const useCache = core.getBooleanInput('use-cache')
  const forceBuild = core.getBooleanInput('force-build')
  const installDeps = core.getBooleanInput('install-dependencies')
  const globalDeps = core.getBooleanInput('global-dependencies')
  const modulesDir = core.getInput('modules-dir')
  core.info(`Setup V ${version}${useCache ? '' : ', no cache'}${forceBuild ? ', forced build' : ''}${installDeps ? globalDeps ? ', global' : ', local' : ', no'} dependencies${ modulesDir ? `in "${modulesDir}"` : ''}`)
  const token = core.getInput('token') || envToken
  if (!token) throw new Error('missing token')

  if (workspace) workspace = resolve(workspace)
  else throw new Error('missing workspace')

  const source = await resolveVersion(token, version)
  if (!source) throw new Error(`${version} not found`)
  const { name, sha, date, url } = source
  core.info(`Resolved ${name} as ${sha} from ${date}`)
  if (url) core.info(`Archive is ${url}`)

  const { exeDir, exePath, usedCache, wasBuilt } = await install(sha, url, useCache, forceBuild)

  core.info(`Add ${exeDir} to PATH`)
  core.addPath(exeDir)

  const actualVersion = await getVersion(exePath)
  core.setOutput('version', actualVersion)
  core.setOutput('bin-path', exeDir)
  core.setOutput('v-bin-path', exePath)
  core.setOutput('used-cache', usedCache)
  core.setOutput('was-built', wasBuilt)

  if (installDeps) await dependencies(exePath, globalDeps, modulesDir)
}

run().catch(err => core.setFailed(err))

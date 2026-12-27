const { spawnSync } = require('node:child_process')
const path = require('node:path')
const electron = require('electron')

// Run both tools with the project's Node runtime to avoid native Windows crashes.
function runTool(name, args) {
  const result = spawnSync(electron, args, {
    // The packager needs raw file access when creating app.asar.
    env: { ...process.env, ELECTRON_RUN_AS_NODE: '1', ELECTRON_NO_ASAR: '1' },
    stdio: 'inherit',
  })

  if (result.error) throw result.error
  if (result.status !== 0) {
    console.error(name + ' failed:', result.signal ?? result.status)
    process.exit(1)
  }
}

const viteRoot = path.dirname(require.resolve('vite/package.json'))
runTool('vite', [path.join(viteRoot, 'bin', 'vite.js'), 'build'])

// The builder CLI treats Electron's script path as a positional argument.
runTool('electron-builder', ['-e', "require('electron-builder/cli.js')"])

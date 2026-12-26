'use strict';

const { spawn, spawnSync } = require('child_process');
const path = require('path');

function toPosixPath(p) {
  return String(p || '').split(path.sep).join('/');
}

function runVersionCommand(cmd) {
  try {
    const res = spawnSync(cmd, ['-version'], {
      encoding: 'utf8',
      timeout: 5000,
      windowsHide: true,
    });
    if (res.error) {
      return { available: false, version: null, error: res.error.message };
    }
    const output = `${res.stdout || ''}\n${res.stderr || ''}`.trim();
    const firstLine = output.split(/\r?\n/).find((line) => line.trim().length > 0) || '';
    return {
      available: res.status === 0,
      version: firstLine.trim() || null,
      raw: output,
    };
  } catch (err) {
    return { available: false, version: null, error: err.message };
  }
}

function detectEnvironment(workspaceRoot) {
  const javaInfo = runVersionCommand('java');
  const javacInfo = runVersionCommand('javac');
  const jdkVersion = javacInfo.version || javaInfo.version || null;

  return {
    platform: process.platform,
    arch: process.arch,
    nodeVersion: process.version,
    javaAvailable: javaInfo.available,
    javacAvailable: javacInfo.available,
    javaVersion: javaInfo.version,
    javacVersion: javacInfo.version,
    jdkVersion,
    workspaceRoot,
  };
}

function killProcessTree(child) {
  if (!child || !child.pid || child.exitCode !== null || child.signalCode !== null) {
    return;
  }

  if (process.platform === 'win32') {
    try {
      const killer = spawn('taskkill', ['/pid', String(child.pid), '/T', '/F'], {
        stdio: 'ignore',
        windowsHide: true,
      });
      killer.on('error', () => {
        try {
          child.kill('SIGKILL');
        } catch (_) {
          // ignore
        }
      });
    } catch (_) {
      try {
        child.kill('SIGKILL');
      } catch (__) {
        // ignore
      }
    }
    return;
  }

  try {
    process.kill(-child.pid, 'SIGKILL');
  } catch (_) {
    try {
      child.kill('SIGKILL');
    } catch (__) {
      // ignore
    }
  }
}

function openBrowser(url) {
  try {
    let cmd;
    let args;
    if (process.platform === 'win32') {
      cmd = 'cmd';
      args = ['/c', 'start', '', url];
    } else if (process.platform === 'darwin') {
      cmd = 'open';
      args = [url];
    } else {
      cmd = 'xdg-open';
      args = [url];
    }
    const child = spawn(cmd, args, {
      detached: true,
      stdio: 'ignore',
      windowsHide: true,
    });
    child.on('error', () => {});
    child.unref();
  } catch (_) {
    // Ignore browser launch errors in headless environments
  }
}

module.exports = {
  toPosixPath,
  detectEnvironment,
  killProcessTree,
  openBrowser,
};

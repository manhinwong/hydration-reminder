// Bootstrap script - runs before main.js
// Sets up the require hook to provide Electron APIs without the npm wrapper

// First, ensure the built-in electron module can be required properly
// by intercepting require('electron') calls and providing the real API

const Module = require('module');
const originalRequire = Module.prototype.require;

// Keep track of whether we've set up the hook
let hookSetup = false;
let electronAPI = null;

// Set up the require hook
if (!hookSetup) {
  hookSetup = true;

  Module.prototype.require = function(id) {
    // If someone tries to require 'electron' and we have it loaded, return it
    if (id === 'electron' && electronAPI) {
      return electronAPI;
    }

    // Otherwise, use the original require
    const mod = originalRequire.apply(this, arguments);

    // If we just loaded electron and it's the real API, store it
    if (id === 'electron' && mod && typeof mod === 'object' && (mod.app || mod.BrowserWindow || mod.ipcMain)) {
      electronAPI = mod;
    }

    return mod;
  };
}

// Now try to load and cache the Electron API from the built-in module
// This happens before main.js loads, so when main.js requires('electron'),
// it will either get our cached version or the hook will provide it

try {
  electronAPI = process.binding('electron');
  if (!electronAPI || typeof electronAPI !== 'object') {
    electronAPI = null;
  }
} catch (e) {
  // electron binding not available
}

// If we still don't have it, try a direct require which should work inside Electron
if (!electronAPI) {
  try {
    // This may work in some Electron configurations
    const e = originalRequire('electron');
    if (e && typeof e === 'object' && (e.app || e.BrowserWindow || e.ipcMain)) {
      electronAPI = e;
    }
  } catch (err) {
    // Electron API not available through direct require
  }
}

// Now load the actual main application
require('./main.js');

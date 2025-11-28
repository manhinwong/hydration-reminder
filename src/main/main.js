const path = require('path');
const { app, BrowserWindow, Tray, Menu, nativeImage, Notification, ipcMain } = require('electron');

class HydrationReminderApp {
  constructor() {
    this.mainWindow = null;
    this.tray = null;
    this.reminderInterval = null;
    this.settings = {
      reminderInterval: 60, // minutes
      workingHours: { start: 9, end: 17 },
      enabled: true,
      minimizeToTray: true
    };
  }

  createWindow() {
    this.mainWindow = new BrowserWindow({
      width: 400,
      height: 600,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        preload: path.join(__dirname, 'preload.js')
      },
      icon: path.join(__dirname, '../../assets/icon.png'),
      show: false,
      titleBarStyle: 'hiddenInset'
    });

    const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged;
    if (isDev && process.env.ELECTRON_IS_DEV !== 'false') {
      this.mainWindow.loadURL('http://localhost:3000');
      this.mainWindow.webContents.openDevTools();
    } else {
      this.mainWindow.loadFile(path.join(__dirname, '../../build/index.html'));
    }

    this.mainWindow.once('ready-to-show', () => {
      this.mainWindow.show();
    });

    this.mainWindow.on('close', (event) => {
      if (this.settings.minimizeToTray) {
        event.preventDefault();
        this.mainWindow.hide();
      }
    });
  }

  createTray() {
    const trayIcon = nativeImage.createFromPath(path.join(__dirname, '../../assets/tray-icon.png'));
    this.tray = new Tray(trayIcon.resize({ width: 16, height: 16 }));
    
    const contextMenu = Menu.buildFromTemplate([
      {
        label: 'Show App',
        click: () => {
          this.mainWindow.show();
        }
      },
      {
        label: 'Drink Water Now!',
        click: () => {
          this.showHydrationReminder();
        }
      },
      { type: 'separator' },
      {
        label: 'Settings',
        click: () => {
          this.mainWindow.show();
          this.mainWindow.webContents.send('navigate-to-settings');
        }
      },
      { type: 'separator' },
      {
        label: 'Quit',
        click: () => {
          app.quit();
        }
      }
    ]);

    this.tray.setContextMenu(contextMenu);
    this.tray.setToolTip('Hydration Reminder');
    
    this.tray.on('click', () => {
      this.mainWindow.isVisible() ? this.mainWindow.hide() : this.mainWindow.show();
    });
  }

  showHydrationReminder() {
    if (Notification.isSupported()) {
      const notification = new Notification({
        title: '💧 Time to Hydrate!',
        body: 'Remember to drink some water to stay healthy and focused.',
        icon: path.join(__dirname, '../../assets/icon.png'),
        silent: false
      });

      notification.on('click', () => {
        this.mainWindow.show();
        this.mainWindow.webContents.send('log-hydration');
      });

      notification.show();
    }
  }

  startReminderTimer() {
    if (this.reminderInterval) {
      clearInterval(this.reminderInterval);
    }

    if (this.settings.enabled) {
      this.reminderInterval = setInterval(() => {
        const now = new Date();
        const currentHour = now.getHours();
        
        if (currentHour >= this.settings.workingHours.start && 
            currentHour < this.settings.workingHours.end) {
          this.showHydrationReminder();
        }
      }, this.settings.reminderInterval * 60 * 1000);
    }
  }

  setupIPC() {
    ipcMain.handle('get-settings', () => {
      return this.settings;
    });

    ipcMain.handle('update-settings', (event, newSettings) => {
      this.settings = { ...this.settings, ...newSettings };
      this.startReminderTimer();
      return this.settings;
    });

    ipcMain.handle('show-notification', () => {
      this.showHydrationReminder();
    });
  }

  init() {
    app.whenReady().then(() => {
      this.createWindow();
      this.createTray();
      this.setupIPC();
      this.startReminderTimer();

      app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
          this.createWindow();
        }
      });
    });

    app.on('window-all-closed', () => {
      if (process.platform !== 'darwin') {
        app.quit();
      }
    });

    app.on('before-quit', () => {
      if (this.reminderInterval) {
        clearInterval(this.reminderInterval);
      }
    });
  }
}

const hydrationApp = new HydrationReminderApp();
hydrationApp.init();
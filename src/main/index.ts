import { app, shell, BrowserWindow, ipcMain, dialog } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/logo.png?asset'
import electronUpdater, { type AppUpdater } from 'electron-updater'
import { registerScraperHandlers } from './ipc/scraperHandlers'
import { initializeLicenseHandlers } from './ipc/licenseHandlers'

export function getAutoUpdater(): AppUpdater {
  const { autoUpdater } = electronUpdater
  return autoUpdater
}

// Configure auto-updater
const autoUpdater = getAutoUpdater()

// Enable logging for debugging
const log = require('electron-log')
autoUpdater.logger = log

if (is.dev) {
  log.transports.file.level = 'debug'
  // Force dev update config for development testing
  autoUpdater.forceDevUpdateConfig = true
} else {
  // Production logging
  log.transports.file.level = 'info'
  log.info('Application starting...')
  log.info('Version:', app.getVersion())
  log.info('Platform:', process.platform)
}

// Auto-updater event handlers
autoUpdater.on('checking-for-update', () => {
  console.log('Checking for update...')
})

autoUpdater.on('update-available', (info) => {
  console.log('Update available:', info)
  dialog.showMessageBox({
    type: 'info',
    title: 'Update Available',
    message: `Version ${info.version} is available. Downloading...`,
    buttons: ['OK']
  })
})

autoUpdater.on('update-not-available', (info) => {
  console.log('Update not available:', info)
})

autoUpdater.on('error', (err) => {
  console.error('Auto-updater error:', err)
  dialog.showErrorBox('Update Error', `Error: ${err.message}`)
})

autoUpdater.on('download-progress', (progressObj) => {
  console.log('Download progress:', progressObj)
})

autoUpdater.on('update-downloaded', (info) => {
  console.log('Update downloaded:', info)
  dialog
    .showMessageBox({
      type: 'info',
      title: 'Update Ready',
      message: `Version ${info.version} has been downloaded. Restart the application to apply the update.`,
      buttons: ['Restart', 'Later']
    })
    .then((result) => {
      if (result.response === 0) {
        autoUpdater.quitAndInstall()
      }
    })
})

function createWindow(): void {
  try {
    log.info('Creating main window...')

    // Create the browser window.
    // Note: Icon is embedded by electron-builder, no need to set it here for Windows
    const mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1200,
    minHeight: 700,
    show: false,
    frame: false,
    autoHideMenuBar: true,
    backgroundColor: '#020617',
    ...(process.platform !== 'win32' && { icon }), // Only set icon for non-Windows platforms
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      webSecurity: false // Allow loading external images
    }
  })

  mainWindow.on('ready-to-show', () => {
    log.info('Window ready to show')
    mainWindow.show()
    log.info('Window shown successfully')
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    log.info('Loading dev URL:', process.env['ELECTRON_RENDERER_URL'])
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    const htmlPath = join(__dirname, '../renderer/index.html')
    log.info('Loading HTML file:', htmlPath)
    mainWindow.loadFile(htmlPath)
  }
  
  log.info('Window created successfully')
  } catch (error) {
    log.error('Failed to create window:', error)
    dialog.showErrorBox('Startup Error', `Failed to create window: ${error}`)
    throw error
  }
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.genprompt.ai')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // IPC test
  ipcMain.on('ping', () => console.log('pong'))

  // Window control handlers
  ipcMain.on('window-minimize', () => {
    const window = BrowserWindow.getFocusedWindow()
    if (window) window.minimize()
  })

  ipcMain.on('window-maximize', () => {
    const window = BrowserWindow.getFocusedWindow()
    if (window) {
      if (window.isMaximized()) {
        window.unmaximize()
      } else {
        window.maximize()
      }
    }
  })

  ipcMain.on('window-close', () => {
    const window = BrowserWindow.getFocusedWindow()
    if (window) window.close()
  })

  // App restart handler
  ipcMain.on('app-restart', () => {
    app.relaunch()
    app.exit(0)
  })

  // IPC handlers for auto-updater
  ipcMain.handle('check-for-updates', () => {
    return autoUpdater.checkForUpdates()
  })

  ipcMain.handle('download-update', () => {
    return autoUpdater.downloadUpdate()
  })

  ipcMain.handle('quit-and-install', () => {
    autoUpdater.quitAndInstall()
  })

  // Register IPC handlers BEFORE creating window
  log.info('Registering IPC handlers...')
  
  // Register scraper handlers
  registerScraperHandlers()
  log.info('Scraper handlers registered')
  
  // Register license handlers
  initializeLicenseHandlers()
  log.info('License handlers registered')

  // Gemini API handler
  ipcMain.handle('generate-prompts', async (_, { apiKey, prompt, count, imageBase64 }) => {
    try {
      const axios = require('axios')
      const https = require('https')

      // Create custom HTTPS agent with better configuration
      const httpsAgent = new https.Agent({
        keepAlive: true,
        timeout: 60000,
        rejectUnauthorized: true
      })

      // Build the parts array based on whether we have an image
      const parts: any[] = []

      if (imageBase64) {
        // Image mode: analyze image and generate prompts
        parts.push({
          inline_data: {
            mime_type: 'image/jpeg',
            data: imageBase64
          }
        })
        parts.push({
          text: prompt
            ? `Analyze this image and generate exactly ${count} creative and diverse image prompts similar to this image. ${prompt}

Each prompt should be unique, descriptive, and suitable for AI image generation.
Return ONLY the prompts, one per line, without numbering or additional text.`
            : `Analyze this image and generate exactly ${count} creative and diverse image prompts similar to this image.

Each prompt should be unique, descriptive, and suitable for AI image generation.
Return ONLY the prompts, one per line, without numbering or additional text.`
        })
      } else {
        // Text mode: generate prompts from idea
        parts.push({
          text: `Generate exactly ${count} creative and diverse image prompts based on this idea: "${prompt}". 
                  
Each prompt should be unique, descriptive, and suitable for AI image generation. 
Return ONLY the prompts, one per line, without numbering or additional text.`
        })
      }

      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
        {
          contents: [
            {
              parts: parts
            }
          ],
          generationConfig: {
            temperature: 0.9,
            maxOutputTokens: 8000
          }
        },
        {
          headers: {
            'Content-Type': 'application/json'
          },
          timeout: 60000,
          httpsAgent: httpsAgent,
          maxRedirects: 5
        }
      )

      const data = response.data

      if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
        const generatedText = data.candidates[0].content.parts[0].text
        const prompts = generatedText
          .split('\n')
          .map((line) => line.trim())
          .filter((line) => line.length > 0 && !line.match(/^\d+[\.\)]/))
          .slice(0, count)

        return { success: true, prompts }
      } else if (data.error) {
        return { success: false, error: data.error.message || 'API Error' }
      } else {
        return { success: false, error: 'Invalid response from Gemini API' }
      }
    } catch (error: any) {
      console.error('Error generating prompts:', error)

      // Handle specific error types
      if (error.response) {
        const errorMsg = error.response.data?.error?.message || error.response.statusText
        return {
          success: false,
          error: `API Error: ${errorMsg}`
        }
      } else if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
        return {
          success: false,
          error: 'Connection timeout. Please check your internet connection and try again.'
        }
      } else if (error.code === 'ENOTFOUND' || error.code === 'EAI_AGAIN') {
        return {
          success: false,
          error: 'Cannot reach Google servers. Please check your internet connection.'
        }
      } else if (error.code === 'ECONNRESET' || error.message?.includes('socket disconnected')) {
        return {
          success: false,
          error: 'Connection was interrupted. Please try again.'
        }
      } else {
        return {
          success: false,
          error: error.message || 'Network error. Please check your connection and try again.'
        }
      }
    }
  })

  createWindow()

  // Check for updates on app start (with a small delay to ensure window is ready)
  setTimeout(() => {
    if (!is.dev) {
      autoUpdater.checkForUpdatesAndNotify()
    }
  }, 3000)

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error)
  dialog.showErrorBox('Application Error', `An error occurred: ${error.message}`)
})

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason)
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.

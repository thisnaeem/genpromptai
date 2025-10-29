import { ipcMain } from "electron";
import { LicenseManager } from "../services/keyauth/LicenseManager";
import { KeyAuth } from "../services/keyauth/KeyAuth";

let licenseManager: LicenseManager;

// Convert technical errors to user-friendly messages
function getUserFriendlyError(error: any): string {
  const errorMessage = error instanceof Error ? error.message : String(error);

  // Network errors
  if (errorMessage.includes('fetch') || errorMessage.includes('network') || errorMessage.includes('ENOTFOUND')) {
    return 'Unable to connect to license server. Please check your internet connection.';
  }

  // License validation errors
  if (errorMessage.includes('invalid') || errorMessage.includes('Invalid')) {
    return 'Invalid license key. Please check your license key and try again.';
  }

  if (errorMessage.includes('expired') || errorMessage.includes('Expired')) {
    return 'Your license has expired. Please renew your license.';
  }

  if (errorMessage.includes('used') || errorMessage.includes('already')) {
    return 'This license key is already in use on another device.';
  }

  if (errorMessage.includes('username') || errorMessage.includes('password')) {
    return 'Incorrect username or password. Please try again.';
  }

  if (errorMessage.includes('HWID') || errorMessage.includes('hardware')) {
    return 'Hardware verification failed. Please contact support.';
  }

  // Timeout errors
  if (errorMessage.includes('timeout') || errorMessage.includes('ETIMEDOUT')) {
    return 'Connection timed out. Please try again.';
  }

  // Default fallback
  return 'License activation failed. Please try again or contact support.';
}

export function initializeLicenseHandlers() {
  // Don't create KeyAuth/LicenseManager here - do it lazily when needed
  // This prevents initialization errors during app startup

  // Helper to get or create license manager
  const getLicenseManager = () => {
    if (!licenseManager) {
      const keyAuth = new KeyAuth({
        name: "gen prompt ai",
        ownerid: "io7qJmaHun",
        version: "1.0",
      });
      licenseManager = new LicenseManager(keyAuth);
    }
    return licenseManager;
  };

  // Initialize license system
  ipcMain.handle("license:initialize", async () => {
    try {
      const manager = getLicenseManager();
      const isValid = await manager.initialize();
      return { success: true, isValid };
    } catch (error) {
      return {
        success: false,
        error: getUserFriendlyError(error),
      };
    }
  });

  // Check if license is activated
  ipcMain.handle("license:isActivated", () => {
    try {
      const manager = getLicenseManager();
      return manager.isLicenseActivated();
    } catch (error) {
      return false;
    }
  });

  // Check if stored license exists
  ipcMain.handle("license:hasStored", () => {
    try {
      const manager = getLicenseManager();
      return manager.hasStoredLicense();
    } catch (error) {
      return false;
    }
  });

  // Activate with license key
  ipcMain.handle("license:activate", async (_event, license: string) => {
    try {
      const manager = getLicenseManager();
      await manager.activateWithLicense(license);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: getUserFriendlyError(error),
      };
    }
  });

  // Login with credentials
  ipcMain.handle("license:login", async (_event, username: string, password: string) => {
    try {
      const manager = getLicenseManager();
      await manager.activateWithCredentials(username, password);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: getUserFriendlyError(error),
      };
    }
  });

  // Register new account
  ipcMain.handle("license:register", async (_event, username: string, password: string, license: string) => {
    try {
      const manager = getLicenseManager();
      await manager.register(username, password, license);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: getUserFriendlyError(error),
      };
    }
  });

  // Get license info
  ipcMain.handle("license:getInfo", () => {
    try {
      const manager = getLicenseManager();
      return { success: true, data: manager.getLicenseInfo() };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to get license info",
      };
    }
  });

  // Get detailed license info
  ipcMain.handle("license:getDetailedInfo", () => {
    try {
      const manager = getLicenseManager();
      return { success: true, data: manager.getDetailedLicenseInfo() };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to get detailed license info",
      };
    }
  });

  // Verify license
  ipcMain.handle("license:verify", async () => {
    try {
      const manager = getLicenseManager();
      const isValid = await manager.verifyLicense();
      return { success: true, isValid };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Verification failed",
      };
    }
  });

  // Deactivate license
  ipcMain.handle("license:deactivate", async () => {
    try {
      const manager = getLicenseManager();
      await manager.deactivate();
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Deactivation failed",
      };
    }
  });
}

export function getLicenseManager(): LicenseManager {
  return licenseManager;
}

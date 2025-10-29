import os from "os";
import fs from "fs";
import { execSync } from "child_process";
import crypto from "crypto";

export class HardwareIdProvider {
  getHwid(): string {
    const platform = os.platform();

    switch (platform) {
      case "linux":
        return this.getLinuxHwid();
      case "win32":
        return this.getWindowsHwid();
      case "darwin":
        return this.getMacOsHwid();
      default:
        throw new Error("Unsupported platform for HWID retrieval");
    }
  }

  private getLinuxHwid(): string {
    try {
      return fs.readFileSync("/etc/machine-id", "utf-8").trim();
    } catch (error) {
      console.error("Error reading /etc/machine-id:", error);
      throw new Error("Failed to retrieve HWID on Linux");
    }
  }

  private getWindowsHwid(): string {
    try {
      // Try PowerShell first (works on all modern Windows)
      try {
        const psCommand = `powershell -Command "Get-WmiObject -Class Win32_UserAccount -Filter \\"Name='${os.userInfo().username}'\\" | Select-Object -ExpandProperty SID"`;
        const sid = execSync(psCommand, { encoding: 'utf-8' }).trim();
        
        if (sid && sid.length > 0 && !sid.includes('error')) {
          return sid;
        }
      } catch (psError) {
        console.warn("PowerShell method failed, trying alternative:", psError);
      }

      // Fallback: Use machine-specific identifiers
      const machineId = this.generateWindowsMachineId();
      return machineId;
    } catch (error) {
      console.error("Error retrieving HWID on Windows:", error);
      throw new Error("Failed to retrieve HWID on Windows");
    }
  }

  private generateWindowsMachineId(): string {
    // Generate a consistent machine ID based on system info
    const systemInfo = {
      hostname: os.hostname(),
      username: os.userInfo().username,
      platform: os.platform(),
      arch: os.arch(),
      cpus: os.cpus()[0]?.model || 'unknown',
    };

    // Create a hash from system info
    const hash = crypto
      .createHash('sha256')
      .update(JSON.stringify(systemInfo))
      .digest('hex');

    return hash;
  }

  private getMacOsHwid(): string {
    try {
      const output = execSync("ioreg -l | grep IOPlatformSerialNumber").toString();
      const parts = output.split("=");
      const serial = parts[1]?.trim().replace(/"/g, "") ?? "";
      return serial;
    } catch (error) {
      console.error("Error retrieving serial number on macOS:", error);
      throw new Error("Failed to retrieve HWID on macOS");
    }
  }
}

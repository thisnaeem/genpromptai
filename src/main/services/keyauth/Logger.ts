import fs from "fs";
import os from "os";
import { app } from "electron";

export class Logger {
  private readonly logDirectory: string;

  constructor(private readonly enabled: boolean = true) {
    // Get app name safely
    const exeName = this.getExeName();
    this.logDirectory = `${os.homedir()}/AppData/Roaming/KeyAuth/debug/${exeName}`;
  }

  private getExeName(): string {
    try {
      // Try to get from app name first (works in production)
      if (app && app.getName) {
        return app.getName();
      }
      
      // Fallback to process.argv
      if (process.argv && process.argv[1]) {
        const path = process.argv[1];
        return path.split("\\").pop() || path.split("/").pop() || "keyauth-app";
      }
      
      return "keyauth-app";
    } catch (error) {
      return "keyauth-app";
    }
  }

  log(message: string): void {
    console.log(message);

    if (!this.enabled) return;

    try {
      this.ensureLogDirectory();
      const logFilePath = this.getLogFilePath();
      const redactedMessage = this.redactSensitiveData(message);
      const logMessage = this.formatLogMessage(redactedMessage);

      fs.appendFileSync(logFilePath, logMessage, "utf-8");
    } catch (error) {
      console.error("Error logging data:", error instanceof Error ? error.message : "Unknown error");
    }
  }

  private ensureLogDirectory(): void {
    if (!fs.existsSync(this.logDirectory)) {
      fs.mkdirSync(this.logDirectory, { recursive: true });
    }
  }

  private getLogFilePath(): string {
    const logFileName = `${new Date()
      .toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })
      .replace(/ /g, "_")}_logs.txt`;
    return `${this.logDirectory}/${logFileName}`;
  }

  private redactSensitiveData(content: string): string {
    const sensitiveFields = ["sessionid", "ownerid", "app", "version", "fileid", "webhooks", "nonce"];
    let redacted = content;

    for (const field of sensitiveFields) {
      const regex = new RegExp(`"${field}":\\s*".*?"`, "g");
      redacted = redacted.replace(regex, `"${field}": "[REDACTED]"`);
    }

    return redacted;
  }

  private formatLogMessage(message: string): string {
    const exeName = this.getExeName();
    return `[${new Date().toISOString()}] [${exeName}] ${message}\n`;
  }
}

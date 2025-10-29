import fs from "fs";
import path from "path";
import crypto from "crypto";
import { app } from "electron";

export interface StoredLicense {
  license: string;
  username?: string;
  hwid: string;
  activatedAt: number;
  lastVerified: number;
}

export class LicenseStorage {
  private storagePath: string | null = null;
  private encryptionKey: Buffer | null = null;

  constructor() {
    // Don't initialize paths in constructor - do it lazily
  }

  private ensureInitialized(): void {
    if (!this.storagePath) {
      try {
        const userDataPath = app.getPath("userData");
        this.storagePath = path.join(userDataPath, "keyauth-license.dat");
        this.encryptionKey = this.getEncryptionKey();
      } catch (error) {
        console.error("Failed to initialize storage paths:", error);
        throw new Error("Failed to initialize license storage");
      }
    }
  }

  save(license: StoredLicense): void {
    this.ensureInitialized();
    try {
      const encrypted = this.encrypt(JSON.stringify(license));
      fs.writeFileSync(this.storagePath!, encrypted, "utf-8");
    } catch (error) {
      console.error("Failed to save license:", error);
      throw new Error("Failed to save license data");
    }
  }

  load(): StoredLicense | null {
    this.ensureInitialized();
    try {
      if (!fs.existsSync(this.storagePath!)) {
        return null;
      }

      const encrypted = fs.readFileSync(this.storagePath!, "utf-8");
      const decrypted = this.decrypt(encrypted);
      return JSON.parse(decrypted);
    } catch (error) {
      console.error("Failed to load license:", error);
      return null;
    }
  }

  delete(): void {
    this.ensureInitialized();
    try {
      if (fs.existsSync(this.storagePath!)) {
        fs.unlinkSync(this.storagePath!);
      }
    } catch (error) {
      console.error("Failed to delete license:", error);
    }
  }

  exists(): boolean {
    this.ensureInitialized();
    return fs.existsSync(this.storagePath!);
  }

  private encrypt(text: string): string {
    this.ensureInitialized();
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv("aes-256-cbc", this.encryptionKey!, iv);
    let encrypted = cipher.update(text, "utf-8", "hex");
    encrypted += cipher.final("hex");
    return iv.toString("hex") + ":" + encrypted;
  }

  private decrypt(text: string): string {
    this.ensureInitialized();
    const parts = text.split(":");
    const iv = Buffer.from(parts[0], "hex");
    const encryptedText = parts[1];
    const decipher = crypto.createDecipheriv("aes-256-cbc", this.encryptionKey!, iv);
    let decrypted = decipher.update(encryptedText, "hex", "utf-8");
    decrypted += decipher.final("utf-8");
    return decrypted;
  }

  private getEncryptionKey(): Buffer {
    try {
      // Try to get machine-specific key
      const machineId = require("node-machine-id").machineIdSync();
      return crypto.scryptSync(machineId, "keyauth-salt", 32);
    } catch (error) {
      console.warn("Failed to get machine ID, using fallback:", error);
      // Fallback to app-specific key
      const fallbackKey = `keyauth-${app.getName()}-${app.getVersion()}`;
      return crypto.scryptSync(fallbackKey, "keyauth-salt", 32);
    }
  }
}

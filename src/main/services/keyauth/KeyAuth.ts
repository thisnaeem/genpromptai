import { Buffer } from "buffer";
import fs from "fs";
import crypto from "crypto";
import { KeyAuthOptions, KeyAuthUserData, KeyAuthAppData } from "./types";
import { ApiClient } from "./ApiClient";
import { SessionManager } from "./SessionManager";
import { HardwareIdProvider } from "./HardwareIdProvider";
import { Logger } from "./Logger";
import { QRCodeHelper } from "./QRCodeHelper";

export class KeyAuth {
  private readonly name: string;
  private readonly ownerid: string;
  private readonly version: string;
  private readonly hashToCheck?: string;
  private readonly url: string;
  private readonly path?: string;

  private readonly apiClient: ApiClient;
  private readonly sessionManager: SessionManager;
  private readonly hwidProvider: HardwareIdProvider;
  private readonly logger: Logger;
  private readonly qrCodeHelper: QRCodeHelper;

  constructor(options: KeyAuthOptions) {
    this.validateOptions(options);

    this.name = options.name;
    this.ownerid = options.ownerid;
    this.version = options.version;
    this.hashToCheck = options.hash_to_check;
    this.url = options.url ?? "https://keyauth.win/api/1.3/";
    this.path = options.path;

    this.apiClient = new ApiClient(this.url);
    this.sessionManager = new SessionManager();
    this.hwidProvider = new HardwareIdProvider();
    this.logger = new Logger(true);
    this.qrCodeHelper = new QRCodeHelper();
  }

  get userData(): KeyAuthUserData | null {
    return this.sessionManager.getUserData();
  }

  get appData(): KeyAuthAppData | null {
    return this.sessionManager.getAppData();
  }

  async init(): Promise<void> {
    if (this.sessionManager.isInitialized()) {
      console.log("Application already initialized");
      return;
    }

    const token = this.readTokenFile();
    const postData = this.buildInitRequest(token);

    const response = await this.apiClient.request(postData);

    this.handleInitResponse(response);
  }

  async register(username: string, password: string, license: string, hwid?: string): Promise<void> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "register",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
      username,
      pass: password,
      key: license,
      hwid: hwid || this.hwidProvider.getHwid(),
    });

    this.handleAuthResponse(response);
  }

  async login(username: string, password: string, code?: string, hwid?: string): Promise<void> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "login",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
      username,
      pass: password,
      hwid: hwid || this.hwidProvider.getHwid(),
      ...(code && { code }),
    });

    this.handleAuthResponse(response);
  }

  async license(license: string, code?: string, hwid?: string): Promise<void> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "license",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
      key: license,
      hwid: hwid || this.hwidProvider.getHwid(),
      ...(code && { code }),
    });

    this.handleAuthResponse(response);
  }

  async upgrade(username: string, license: string): Promise<boolean> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "upgrade",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
      username,
      key: license,
    });

    if (response.success) {
      console.log(response.message);
      return true;
    } else {
      throw new Error(response.message || "Upgrade failed");
    }
  }

  async getVar(name: string): Promise<string> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "var",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
      varid: name,
    });

    if (response.success) {
      return response.message || "";
    } else {
      throw new Error(response.message || "Failed to get variable");
    }
  }

  async getUserVar(name: string): Promise<string> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "getvar",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
      var: name,
    });

    if (response.success) {
      return response.message || "";
    } else {
      console.log("NOTE: This is for user variables, not normal variables.");
      console.log("Use KeyAuthApp.getVar(\"{var_name}\") for normal variables");
      throw new Error(response.message || "Failed to get user variable");
    }
  }

  async setUserVar(name: string, value: string): Promise<boolean> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "setvar",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
      varid: name,
      data: value,
    });

    if (response.success) {
      return true;
    } else {
      throw new Error(response.message || "Failed to set user variable");
    }
  }

  async ban(): Promise<boolean> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "ban",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
    });

    if (response.success) {
      return true;
    } else {
      throw new Error(response.message || "Ban failed");
    }
  }

  async getFile(id: string): Promise<Buffer> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "file",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
      fileid: id,
    });

    if (response.success && response.contents) {
      return Buffer.from(response.contents, "hex");
    } else {
      throw new Error(response.message || "Failed to get file");
    }
  }

  async webhook(id: string, param: string, body?: string, conttype?: string): Promise<string> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "webhook",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
      webid: id,
      params: param,
      body,
      conttype,
    });

    if (response.success) {
      return response.message || "";
    } else {
      throw new Error(response.message || "Webhook failed");
    }
  }

  async check(): Promise<boolean> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "check",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
    });

    return response.success;
  }

  async checkBlacklist(): Promise<boolean> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "checkblacklist",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
      hwid: this.hwidProvider.getHwid(),
    });

    return response.success;
  }

  async log(message: string): Promise<void> {
    this.ensureInitialized();

    await this.apiClient.request({
      type: "log",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
      message,
      pcuser: require("os").userInfo().username,
    });
  }

  async fetchOnline(): Promise<number | null> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "fetchOnline",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
    });

    if (response.success && response.users) {
      const count = Number(response.users);
      return count === 0 ? null : count;
    }

    return null;
  }

  async fetchStats(): Promise<void> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "fetchStats",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
    });

    if (response.success && response.appinfo) {
      this.sessionManager.setAppData(response.appinfo);
    }
  }

  async chatGet(channel: string): Promise<any[] | false> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "chatget",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
      channel,
    });

    return response.success ? response.messages || [] : false;
  }

  async chatSend(message: string, channel: string): Promise<boolean> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "chatsend",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
      channel,
      message,
    });

    return response.success;
  }

  async changeUsername(username: string): Promise<boolean> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "changeUsername",
      newUsername: username,
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
    });

    if (response.success) {
      console.log("Username changed successfully");
      return true;
    }

    return false;
  }

  async logout(): Promise<void> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "logout",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
    });

    if (!response.success) {
      throw new Error(response.message || "Logout failed");
    }
  }

  async enable2fa(code?: string): Promise<void> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "2faenable",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
      ...(code && { code }),
    });

    if (response.success) {
      if (!code && response["2fa"]) {
        console.log("Your 2fa secret code is:", response["2fa"].secret_code);
        await this.qrCodeHelper.display(response["2fa"].QRCode);
        // Return to allow caller to handle code input
      } else {
        console.log("2FA enabled successfully");
      }
    } else {
      throw new Error(response.message || "Failed to enable 2FA");
    }
  }

  async disable2fa(code: string): Promise<void> {
    this.ensureInitialized();

    const response = await this.apiClient.request({
      type: "2fadisable",
      name: this.name,
      ownerid: this.ownerid,
      sessionid: this.sessionManager.getSessionId(),
      code,
    });

    if (!response.success) {
      throw new Error(response.message || "Failed to disable 2FA");
    }
  }

  getHwid(): string {
    return this.hwidProvider.getHwid();
  }

  getChecksum(): string {
    const md5Hash = crypto.createHash("md5");
    const file = fs.readFileSync(process.argv.slice(2).join(""), { encoding: "binary" });
    md5Hash.update(file);
    return md5Hash.digest("hex");
  }

  private validateOptions(options: KeyAuthOptions): void {
    if (!options.name || !options.ownerid || !options.version) {
      throw new Error("Name, ownerid, and version are required");
    }
  }

  private readTokenFile(): string {
    if (!this.path) return "";

    try {
      return fs.readFileSync(this.path, "utf-8").trim();
    } catch (error) {
      console.error(`Failed to read file at path ${this.path}:`, error);
      throw new Error("Failed to read token file");
    }
  }

  private buildInitRequest(token: string): Record<string, any> {
    return {
      type: "init",
      name: this.name,
      ownerid: this.ownerid,
      version: this.version,
      hash: this.hashToCheck,
      ...(this.path && {
        token,
        thash: crypto.createHash("sha256").update(token).digest("hex"),
      }),
    };
  }

  private handleInitResponse(response: any): void {
    if (response === "KeyAuth_Invalid") {
      throw new Error("This application does not exist");
    }

    if (response.message === "invalidver") {
      this.handleInvalidVersion(response);
    }

    if (!response.success) {
      throw new Error(response.message || "Initialization failed");
    }

    this.sessionManager.setSessionId(response.sessionid);
    this.logger.log(JSON.stringify(response));
  }

  private handleInvalidVersion(response: any): void {
    if (response.download) {
      throw new Error(`Your application is outdated. Download: ${response.download}`);
    } else {
      throw new Error("Your application is outdated. Please contact support for the latest version.");
    }
  }

  private handleAuthResponse(response: any): void {
    if (response.success) {
      console.log(response.message);
      this.sessionManager.setUserData(response.info);
      this.logger.log(JSON.stringify(response));
    } else {
      throw new Error(response.message || "Authentication failed");
    }
  }

  private ensureInitialized(): void {
    if (!this.sessionManager.isInitialized()) {
      throw new Error("Application not initialized. Please initialize first.");
    }
  }


}

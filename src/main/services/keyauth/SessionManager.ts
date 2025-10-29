import { KeyAuthUserData, KeyAuthAppData } from "./types";

export class SessionManager {
  private sessionId?: string;
  private initialized = false;
  private userData: KeyAuthUserData | null = null;
  private appData: KeyAuthAppData | null = null;

  getSessionId(): string | undefined {
    return this.sessionId;
  }

  setSessionId(sessionId: string): void {
    this.sessionId = sessionId;
    this.initialized = true;
  }

  isInitialized(): boolean {
    return this.initialized;
  }

  getUserData(): KeyAuthUserData | null {
    return this.userData;
  }

  setUserData(data: any): void {
    this.userData = {
      username: data.username,
      ip: data.ip,
      hwid: data.hwid || "N/A",
      expires: data.subscriptions[0]?.expiry || 0,
      createdate: data.createdate,
      lastlogin: data.lastlogin,
      subscription: data.subscriptions[0]?.subscription || "",
      subscriptions: data.subscriptions || [],
    };
  }

  getAppData(): KeyAuthAppData | null {
    return this.appData;
  }

  setAppData(data: any): void {
    this.appData = {
      numUsers: data.numUsers,
      numKeys: data.numKeys,
      app_ver: data.version,
      customer_panel: data.customerPanelLink,
      onlineUsers: data.numOnlineUsers,
    };
  }

  clear(): void {
    this.sessionId = undefined;
    this.initialized = false;
    this.userData = null;
    this.appData = null;
  }
}

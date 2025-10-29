export interface KeyAuthOptions {
  name: string;
  ownerid: string;
  version: string;
  hash_to_check?: string;
  url?: string;
  path?: string;
}

export interface KeyAuthUserData {
  username: string;
  ip: string;
  hwid: string;
  expires: number;
  createdate: number;
  lastlogin: number;
  subscription: string;
  subscriptions: Array<{
    subscription: string;
    key: string;
    expiry: string;
    timeleft: number;
  }>;
}

export interface KeyAuthAppData {
  numUsers: number;
  numKeys: number;
  app_ver: string;
  customer_panel: string;
  onlineUsers: number;
}

export interface KeyAuthResponse {
  success: boolean;
  message?: string;
  sessionid?: string;
  info?: any;
  appinfo?: any;
  download?: string;
  users?: string;
  messages?: any[];
  contents?: string;
  "2fa"?: {
    secret_code: string;
    QRCode: string;
  };
}

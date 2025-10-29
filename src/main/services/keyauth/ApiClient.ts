import { verifyKey } from "discord-interactions";
import { KeyAuthResponse } from "./types";

export class ApiClient {
  private readonly publicKey = "5586b4bc69c7a4b487e4563a4cd96afd39140f919bd31cea7d1c6a1e8439422b";
  private readonly bufferSeconds = 5;

  constructor(private readonly url: string) {}

  async request(data: Record<string, any>): Promise<KeyAuthResponse> {
    try {
      const response = await fetch(this.url, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams(data).toString(),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const responseData = await response.json();

      // Skip signature verification for certain request types
      const skipVerification = ["log", "file", "2faenable", "2fadisable"];
      if (!skipVerification.includes(data.type)) {
        this.verifyResponse(response, responseData);
      }

      return responseData;
    } catch (error) {
      console.error("API request failed:", error);
      throw error;
    }
  }

  private verifyResponse(response: Response, responseData: any): void {
    const signature = response.headers.get("x-signature-ed25519");
    const timestamp = response.headers.get("x-signature-timestamp");

    if (!signature || !timestamp) {
      throw new Error("Missing signature or timestamp in response headers");
    }

    this.validateTimestamp(timestamp);

    if (!verifyKey(Buffer.from(JSON.stringify(responseData), "utf-8"), signature, timestamp, this.publicKey)) {
      throw new Error("Signature checksum failed. Request was tampered with or session ended.");
    }
  }

  private validateTimestamp(timestamp: string): void {
    const serverTime = new Date(Number(timestamp) * 1000);
    const currentTime = new Date();
    const timeDifference = Math.abs(serverTime.getTime() - currentTime.getTime()) / 1000;

    if (timeDifference > this.bufferSeconds + 20) {
      throw new Error(`Time difference is too large: ${timeDifference} seconds. Try syncing your date and time settings.`);
    }
  }
}

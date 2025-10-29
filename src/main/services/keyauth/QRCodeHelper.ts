import * as QRCode from "qrcode";
import fs from "fs";
import os from "os";
import { exec } from "child_process";

export class QRCodeHelper {
  async display(qrCodeUrl: string, outputPath?: string): Promise<void> {
    try {
      const qrCode = await QRCode.toDataURL(qrCodeUrl);
      const base64Data = qrCode.split(",")[1];

      if (!base64Data) {
        throw new Error("Invalid QR code data");
      }

      const img = Buffer.from(base64Data, "base64");
      const filePath = outputPath || "qrcode.png";
      fs.writeFileSync(filePath, img);

      await this.openImage(filePath);
    } catch (error) {
      console.error("Failed to generate QR code:", error);
      throw error;
    }
  }

  private async openImage(filePath: string): Promise<void> {
    const platform = os.platform();
    const commands: Record<string, string> = {
      win32: `start ${filePath}`,
      darwin: `open ${filePath}`,
      linux: `xdg-open ${filePath}`,
    };

    const openCommand = commands[platform];
    if (!openCommand) {
      console.error("Unsupported platform for opening the QR code image");
      return;
    }

    exec(openCommand, (error) => {
      if (error) {
        console.error("Failed to display the QR code image:", error);
      }
    });
  }
}

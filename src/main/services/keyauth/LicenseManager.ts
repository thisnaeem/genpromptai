import { KeyAuth } from "./KeyAuth";
import { LicenseStorage, StoredLicense } from "./LicenseStorage";

export interface LicenseInfo {
    isValid: boolean;
    license?: string;
    username?: string;
    subscription?: string;
    expiresAt?: Date;
    createdAt?: Date;
    lastLogin?: Date;
    hwid?: string;
    ip?: string;
    daysRemaining?: number;
}

export class LicenseManager {
    private readonly storage: LicenseStorage;
    private readonly keyAuth: KeyAuth;
    private isActivated = false;

    constructor(keyAuth: KeyAuth) {
        this.keyAuth = keyAuth;
        this.storage = new LicenseStorage();
    }

    async initialize(): Promise<boolean> {
        try {
            await this.keyAuth.init();

            const storedLicense = this.storage.load();
            if (storedLicense) {
                return await this.validateStoredLicense(storedLicense);
            }

            return false;
        } catch (error) {
            console.error("License initialization failed:", error);
            return false;
        }
    }

    async activateWithLicense(license: string): Promise<boolean> {
        try {
            await this.keyAuth.license(license);

            const storedLicense: StoredLicense = {
                license,
                hwid: this.keyAuth.getHwid(),
                activatedAt: Date.now(),
                lastVerified: Date.now(),
            };

            this.storage.save(storedLicense);
            this.isActivated = true;

            return true;
        } catch (error) {
            console.error("License activation failed:", error);
            throw error;
        }
    }

    async activateWithCredentials(username: string, password: string): Promise<boolean> {
        try {
            await this.keyAuth.login(username, password);

            const storedLicense: StoredLicense = {
                license: "", // License key not available with login
                username,
                hwid: this.keyAuth.getHwid(),
                activatedAt: Date.now(),
                lastVerified: Date.now(),
            };

            this.storage.save(storedLicense);
            this.isActivated = true;

            return true;
        } catch (error) {
            console.error("Login failed:", error);
            throw error;
        }
    }

    async register(username: string, password: string, license: string): Promise<boolean> {
        try {
            await this.keyAuth.register(username, password, license);

            const storedLicense: StoredLicense = {
                license,
                username,
                hwid: this.keyAuth.getHwid(),
                activatedAt: Date.now(),
                lastVerified: Date.now(),
            };

            this.storage.save(storedLicense);
            this.isActivated = true;

            return true;
        } catch (error) {
            console.error("Registration failed:", error);
            throw error;
        }
    }

    async verifyLicense(): Promise<boolean> {
        try {
            const isValid = await this.keyAuth.check();

            if (isValid) {
                const storedLicense = this.storage.load();
                if (storedLicense) {
                    storedLicense.lastVerified = Date.now();
                    this.storage.save(storedLicense);
                }
            }

            return isValid;
        } catch (error) {
            console.error("License verification failed:", error);
            return false;
        }
    }

    getLicenseInfo(): LicenseInfo {
        const userData = this.keyAuth.userData;
        const storedLicense = this.storage.load();

        if (!userData || !this.isActivated) {
            return { isValid: false };
        }

        const expiresAt = new Date(userData.expires * 1000);
        const now = new Date();
        const daysRemaining = Math.ceil((expiresAt.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

        return {
            isValid: true,
            license: storedLicense?.license || "N/A",
            username: userData.username,
            subscription: userData.subscription,
            expiresAt,
            createdAt: new Date(userData.createdate * 1000),
            lastLogin: new Date(userData.lastlogin * 1000),
            hwid: userData.hwid,
            ip: userData.ip,
            daysRemaining: daysRemaining > 0 ? daysRemaining : 0,
        };
    }

    getDetailedLicenseInfo(): LicenseInfo & { subscriptions: any[] } {
        const basicInfo = this.getLicenseInfo();
        const userData = this.keyAuth.userData;

        return {
            ...basicInfo,
            subscriptions: userData?.subscriptions || [],
        };
    }

    async deactivate(): Promise<void> {
        try {
            await this.keyAuth.logout();
        } catch (error) {
            console.error("Logout failed:", error);
        } finally {
            this.storage.delete();
            this.isActivated = false;
        }
    }

    isLicenseActivated(): boolean {
        return this.isActivated;
    }

    hasStoredLicense(): boolean {
        return this.storage.exists();
    }

    private async validateStoredLicense(storedLicense: StoredLicense): Promise<boolean> {
        try {
            // Check if HWID matches
            const currentHwid = this.keyAuth.getHwid();
            if (storedLicense.hwid !== currentHwid) {
                console.warn("HWID mismatch, license invalid");
                this.storage.delete();
                return false;
            }

            // Try to authenticate with stored license
            if (storedLicense.license) {
                await this.keyAuth.license(storedLicense.license);
            } else if (storedLicense.username) {
                // Can't auto-login without password, need user input
                return false;
            }

            // Update last verified time
            storedLicense.lastVerified = Date.now();
            this.storage.save(storedLicense);
            this.isActivated = true;

            return true;
        } catch (error) {
            console.error("Stored license validation failed:", error);
            this.storage.delete();
            return false;
        }
    }
}

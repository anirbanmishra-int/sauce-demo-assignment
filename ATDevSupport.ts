/**
 * CheckpointManager overview
 *
 * Purpose:
 * - Let tests resume from named checkpoints instead of repeating
 *   already completed steps after a failure or rerun.
 * - Persists both step progress and the browser session so the next run can
 *   continue from the last saved application state.
 *
 * Files written when active:
 * - .../checkpoints/<testName>/progress.json
 *   Stores completed step names as boolean flags.
 * - .../session/storageState.enc
 *   Stores encrypted Playwright storage state, localStorage, sessionStorage,
 *   and the last page URL.
 *
 * Typical flow:
 * - Create with active=true to enable checkpointing for a test.
 * - Call restoreSession(page) before continuing a resumed scenario.
 * - Guard repeated sections with isDone(stepName).
 * - Call markDone(page, stepName) after each resumable step.
 * - Call reset() after the full scenario succeeds.
 *
 * Notes:
 * - When active=false, all methods become no-op style helpers and no files are
 *   read or written.
 * - restoreSession returns false when no saved session exists, restore fails,
 *   or the restored URL redirects to Keycloak, which indicates an expired login.
 *
 *
 ********************************************
 * ScriptDevCheckPointService should be     *
 * used only for Script Development Purpose *
 ********************************************
 */

import fs from "fs";
import path from "path";
import { BrowserContext, Page } from "@playwright/test";
import { log } from "framework/TestLogger";

type IPlaywrightStorageState = {
	cookies: {
		name: string;
		value: string;
		domain: string;
		path: string;
		expires: number;
		httpOnly: boolean;
		secure: boolean;
		sameSite: "Strict" | "Lax" | "None";
	}[];
	origins: {
		origin: string;
		localStorage: {
			name: string;
			value: string;
		}[];
	}[];
};

type ISession = {
	basicProps: {
		URL: string;
	};
	storageState: IPlaywrightStorageState;
	localStorage: Record<string, string>;
	sessionStorage: Record<string, string>;
};

export class ATDevSupport {
	private checkpointPath: string = "";
	private storageStatePath: string = "";
	private state: Record<string, boolean> = {};
	private context: BrowserContext | undefined;
	private active: boolean;

	constructor(testName: string, context: BrowserContext, active: boolean) {
		this.active = active;

		console.log("Checkpoint active:", this.active);
		console.log("Current working directory:", process.cwd());

		if (!this.active) {
			return;
		}

		const safeTestName = testName.replace(/[^a-zA-Z0-9-_]/g, "_").slice(0, 25);

		const dir = path.resolve(process.cwd());
		const checkPointDir = path.resolve(dir, "checkpoints", safeTestName);

		console.log("Checkpoint folder path:", checkPointDir);

		fs.mkdirSync(checkPointDir, { recursive: true });

		this.checkpointPath = path.join(checkPointDir, "progress.json");
		this.storageStatePath = path.join(dir, "session", "storageState.enc");
		this.context = context;

		if (!fs.existsSync(this.checkpointPath)) {
			fs.writeFileSync(
				this.checkpointPath,
				JSON.stringify({}, null, 2),
				"utf-8",
			);
		}

		console.log("Progress file path:", this.checkpointPath);
		console.log("Progress file exists:", fs.existsSync(this.checkpointPath));

		this.loadProgress();
	}

	// ─── Load progress ──────────────────────────────────────
	private loadProgress() {
		if (this.active) {
			if (fs.existsSync(this.checkpointPath)) {
				this.state = JSON.parse(fs.readFileSync(this.checkpointPath, "utf-8"));
				log.info(`Resuming from checkpoint: ${JSON.stringify(this.state)}`);
			}
		}
	}

	/** @description Extracts everything that is stored into the Local Storage */
	private async extractLocalStorage(page: Page) {
		return await page.evaluate(() => {
			const items: Record<string, string> = {};
			for (let i = 0; i < window.localStorage.length; i++) {
				const key = window.localStorage.key(i)!;
				items[key] = window.localStorage.getItem(key)!;
			}
			return items;
		});
	}

	/** @description Extracts everything that is stored into the Session Storage */
	private async extractSessionStorage(page: Page) {
		return await page.evaluate(() => {
			const items: Record<string, string> = {};
			for (let i = 0; i < window.sessionStorage.length; i++) {
				const key = window.sessionStorage.key(i)!;
				items[key] = window.sessionStorage.getItem(key)!;
			}
			return items;
		});
	}

	/**
	 * @description Put everything that was previously stored into the Session Storage
	 * @param page
	 * @param fullSession
	 */
	private async injectLocalAndSessionStorage(
		page: Page,
		fullSession: ISession,
	) {
		await page.addInitScript((session) => {
			// Restore localStorage
			for (const [key, value] of Object.entries(session.localStorage)) {
				window.localStorage.setItem(key, value);
			}
			// Restore sessionStorage
			for (const [key, value] of Object.entries(session.sessionStorage)) {
				window.sessionStorage.setItem(key, value);
			}
		}, fullSession);
	}

	// ─── Save encrypted session (same as your saveCurrentStorageState) ──
	async saveSession(page: Page) {
		if (this.active) {
			const storageState = await this.context?.storageState();
			const basicProps: ISession["basicProps"] = { URL: page.url() };
			const localStorage: ISession["localStorage"] =
				await this.extractLocalStorage(page);
			const sessionStorage: ISession["sessionStorage"] =
				await this.extractSessionStorage(page);
			const fullSession = {
				storageState,
				localStorage,
				sessionStorage,
				basicProps,
			};
			fs.mkdirSync(path.dirname(this.storageStatePath), { recursive: true });
			fs.writeFileSync(
				this.storageStatePath,
				JSON.stringify(fullSession),
				"utf-8",
			);
		}
	}

	/**
	 * @description Restore encrypted session (same as your loginDefaultUser logic)
	 */
	async restoreSession(page: Page): Promise<boolean | void> {
		if (this.active) {
			if (!fs.existsSync(this.storageStatePath)) {
				return false;
			}
			try {
				const sessionData = fs.readFileSync(this.storageStatePath, "utf-8");
				const lastSession: ISession = JSON.parse(sessionData);
				await this.context?.addCookies(lastSession.storageState.cookies ?? []);
				await this.injectLocalAndSessionStorage(page, lastSession);

				await page.goto(lastSession.basicProps.URL ?? "/", {
					waitUntil: "networkidle",
				});
				await page.waitForLoadState("domcontentloaded");

				const sessionValid = !page.url().includes("/keycloak/");
				if (!sessionValid) {
					log.warn("Session expired, fresh login will be required");
				}
				return sessionValid;
			} catch (e) {
				log.error(`Failed to restore checkpoint session: ${e}`);
				return false;
			}
		}
	}

	// ─── Check if step already done ─────────────────────────
	isDone(step: string): boolean {
		if (this.active) {
			return this.state[step] === true;
		}
		return false;
	}

	// ─── Mark step done + save encrypted session ────────────
	async markDone(page: Page, step: string) {
		if (this.active) {
			this.state[step] = true;
			fs.writeFileSync(
				this.checkpointPath,
				JSON.stringify(this.state, null, 2),
			);
			await this.saveSession(page);
			log.info(`Checkpoint saved: ${step}`);
		}
	}

	// ─── Clear all checkpoints after full success ───────────
	reset() {
		if (this.active) {
			fs.rmSync(path.dirname(this.checkpointPath), {
				recursive: true,
				force: true,
			});
			log.info(`Checkpoints cleared`);
		}
	}
}

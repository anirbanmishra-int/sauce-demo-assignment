import fs from "node:fs";
import {
	createServer,
	type IncomingMessage,
	type ServerResponse,
} from "node:http";
import type { AddressInfo } from "node:net";
import path from "node:path";
import {
	calculateTotals,
	MOCK_ITEM,
	toCents,
	validateCoupon,
} from "./coupon.rules";

const HTML_FILE = path.join(__dirname, "coupon.html");

async function readJson(req: IncomingMessage): Promise<unknown> {
	let text = "";
	for await (const chunk of req) text += chunk;
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}

function sendJson(res: ServerResponse, status: number, body: unknown): void {
	res.writeHead(status, { "Content-Type": "application/json" });
	res.end(JSON.stringify(body));
}

function totalsFor(code: string) {
	const { body } = validateCoupon({
		coupon_code: code,
		cart_total: MOCK_ITEM.cents / 100,
		user_id: "USR001",
	});
	const discount = body.success ? toCents(body.discount) : 0;
	return {
		itemName: MOCK_ITEM.name,
		...calculateTotals(MOCK_ITEM.cents, discount),
	};
}

async function handle(
	req: IncomingMessage,
	res: ServerResponse,
): Promise<void> {
	const url = new URL(req.url ?? "/", "http://localhost");
	const route = `${req.method} ${url.pathname}`;

	if (route === "GET /") {
		res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
		res.end(fs.readFileSync(HTML_FILE));
	} else if (route === "POST /api/v1/coupons/validate") {
		// Only the mock accepts this header. It lets tests check coupon expiry.
		const mockTime = req.headers["x-mock-time"];
		const now = typeof mockTime === "string" ? new Date(mockTime) : new Date();
		const { status, body } = validateCoupon(await readJson(req), now);
		sendJson(res, status, body);
	} else if (route === "GET /mock/totals") {
		sendJson(res, 200, totalsFor(url.searchParams.get("code") ?? ""));
	} else {
		sendJson(res, 404, { success: false, message: "Not found" });
	}
}

/** Starts the MOCK coupon page and API on a free local port. */
export async function startCouponMock() {
	const server = createServer((req, res) => {
		handle(req, res).catch(() =>
			sendJson(res, 500, { success: false, message: "Mock server error" }),
		);
	});
	await new Promise<void>((resolve, reject) => {
		server.once("error", reject);
		server.listen(0, "127.0.0.1", resolve);
	});
	const { port } = server.address() as AddressInfo;

	return {
		url: `http://127.0.0.1:${port}`,
		stop: () =>
			new Promise<void>((resolve) => {
				server.close(() => resolve());
				server.closeAllConnections();
			}),
	};
}

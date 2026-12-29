import dotenv from "dotenv";
import path from "node:path";

// Import this file before anything that reads process.env. In CI the settings
// come from the pipeline, so there is no .env file to load.
if (!process.env.CI) {
	dotenv.config({ path: path.resolve(__dirname, "../../.env"), quiet: true });
}

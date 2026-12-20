import { defineConfig } from "orval";

export default defineConfig({
	api: {
		input: {
			target: "http://localhost:3000/api-json"
		},
		output: {
			mode: "tags-split",
			target: "./src/api/generated/endpoints",
			schemas: "./src/api/generated/models",
			client: "react-query",
			httpClient: "axios",
			clean: true,
			override: {
				mutator: {
					path: "./src/lib/mutator.ts",
					name: "customInstance"
				}
			}
		}
	}
});

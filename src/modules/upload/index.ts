import { Elysia } from "elysia";

import { Upload } from "./service";
import { UploadModel } from "./model";

/** Registered as a reference model so the route can reference it by name. */
const UploadModels = new Elysia({ name: "Upload.Model" }).model(UploadModel);

/**
 * Controller — an Elysia instance (1 instance = 1 controller).
 * Routing, validation and cookies live here; business logic lives in the service.
 */
export const upload = new Elysia({ prefix: "/upload" })
	.use(UploadModels)
	.prefix("model", "upload.")
	.post(
		"/",
		async ({ body }) => await Upload.upload(body),
		{
			body: "upload.UploadBody"
			// TODO: enforce the return type once the service returns data
			// response: { 200: "upload.UploadResponse", 413: "upload.UploadTooLarge" }
		}
	);

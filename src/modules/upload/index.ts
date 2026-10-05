import { Elysia, status } from "elysia";

import { Upload } from "./service";
import { UploadModel } from "./model";
import { auth } from "../../middleware/auth";

/** Registered as a reference model so the route can reference it by name. */
const UploadModels = new Elysia({ name: "Upload.Model" }).model(UploadModel);

/**
 * Controller — an Elysia instance (1 instance = 1 controller).
 * Routing, validation and cookies live here; business logic lives in the service.
 */
export const upload = new Elysia()
	.use(UploadModels)
	.use(auth)
	.prefix("model", "upload.")
	// .onError(({code, error}) => {
	// 	if (code === "VALIDATION" && error.all.some(e => e.path.startsWith("/token"))) return status(401, 'Unauthorized')
	// })
	.post(
		"/upload",
		async ({ body, userId }) => await Upload.upload(userId, body),
		{
			headers: "upload.Headers",
			body: "upload.UploadBody",
			response: { 200: "upload.UploadResponse", 413: "upload.UploadTooLarge" }
		},
	);

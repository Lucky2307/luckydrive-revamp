import type { UploadModel } from "./model";

/**
 * Service — business logic, decoupled from the Elysia controller.
 * Uses `abstract class` + `static` so no instance is ever allocated.
 */
export abstract class Upload {
	static async upload(payload: UploadModel["UploadBody"]): Promise<void> {
		// TODO: persist payload.file and return its record,
		// throwing `status(413, "File is too large")` when over the limit.
	}
}

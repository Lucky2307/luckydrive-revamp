import { t, type UnwrapSchema } from "elysia";

/** Maximum accepted size for a single upload (25 MB). */
export const MAX_FILE_SIZE = "25m";

/**
 * Model — data structure and validation for both request and response.
 * Single source of truth: the runtime schema *is* the type.
 */
export const UploadModel = {
	UploadBody: t.Object({
		file: t.File({ maxSize: MAX_FILE_SIZE }),
		folderId: t.Optional(t.Numeric())
	})
	// TODO: add response / error models, e.g.
	// UploadResponse: t.Object({ id: t.Numeric(), url: t.String() }),
	// UploadTooLarge: t.Literal("File exceeds the maximum allowed size")
} as const;

/** Cast every model to a TypeScript type. */
export type UploadModel = {
	[k in keyof typeof UploadModel]: UnwrapSchema<typeof UploadModel[k]>;
};

import { t, type UnwrapSchema } from "elysia";

/**
 * Model — data structure and validation for both request and response.
 * Single source of truth: the runtime schema *is* the type.
 */
export const UploadModel = {
  Headers: t.Object({
    token: t.String(),
  }),
  UploadBody: t.Object({
    videoSize: t.Number({ minimum: 1 }),
    thumbnailSize: t.Number({ minimum: 1 }),
  }),
  UploadResponse: t.Object({
    videoId: t.String(),
    videoUploadUrl: t.String(),
    thumbnailUploadUrl: t.String(),
  }),
  UploadTooLarge: t.Literal(`File exceeds the maximum allowed size of ${t.Number()}MB`),
} as const;

/** Cast every model to a TypeScript type. */
export type UploadModel = {
  [k in keyof typeof UploadModel]: UnwrapSchema<(typeof UploadModel)[k]>;
};

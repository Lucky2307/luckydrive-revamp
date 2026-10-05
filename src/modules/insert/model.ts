import { t, type UnwrapSchema } from "elysia";

/**
 * Model — data structure and validation for both request and response.
 * Single source of truth: the runtime schema *is* the type.
 */
export const InsertModel = {
  Headers: t.Object({
    token: t.String(),
  }),
  InsertBody: t.Object({
    videoId: t.String(),
    fileName: t.String(),
    duration: t.Number(),
    size: t.Number(),
  }),
  InsertResponse: t.Object({
    message: t.String(),
    videoUrl: t.String(),
  }),
} as const;

/** Cast every model to a TypeScript type. */
export type InsertModel = {
  [k in keyof typeof InsertModel]: UnwrapSchema<(typeof InsertModel)[k]>;
};

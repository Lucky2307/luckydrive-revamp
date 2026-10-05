import { t, type UnwrapSchema } from "elysia";

/**
 * Model — data structure and validation for both request and response.
 * Single source of truth: the runtime schema *is* the type.
 */
export const AddUserModel = {
  AddUserBody: t.Object({
    username: t.String(),
    password: t.String(),
    sizeLimit: t.Number({minimum: 1}),
  }),
  AddUserResponse: t.Literal("Success"),
} as const;

/**
 * Cast every model to a TypeScript type.
 * Keys are PascalCase so they can be referenced as
 * `body: "auth.SignInBody"` once registered via `.model()`.
 */
export type AddUserModel = {
  [k in keyof typeof AddUserModel]: UnwrapSchema<(typeof AddUserModel)[k]>;
};

import { t, type UnwrapSchema } from "elysia";

/**
 * Model — data structure and validation for both request and response.
 * Single source of truth: the runtime schema *is* the type.
 */
export const AuthModel = {
  SignInBody: t.Object({
    username: t.String(),
    password: t.String(),
  }),
  SignInResponse: t.Object({ username: t.String(), access_token: t.String() }),
  SignInInvalid: t.Literal("Invalid username/password"),
} as const;

/**
 * Cast every model to a TypeScript type.
 * Keys are PascalCase so they can be referenced as
 * `body: "auth.SignInBody"` once registered via `.model()`.
 */
export type AuthModel = {
  [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]>;
};

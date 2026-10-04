import { t, type UnwrapSchema } from "elysia";

/**
 * Model — data structure and validation for both request and response.
 * Single source of truth: the runtime schema *is* the type.
 */
export const AuthModel = {
	signInBody: t.Object({
		code: t.String(),
	}),
	signInResponse: t.Object({ user_name: t.String(), user_token: t.String() }),
	signInInvalid: t.Literal("Invalid Code")
} as const;

/**
 * Cast every model to a TypeScript type.
 * Keys are PascalCase so they can be referenced as
 * `body: "auth.SignInBody"` once registered via `.model()`.
 */
export type AuthModel = {
	[k in keyof typeof AuthModel]: UnwrapSchema<typeof AuthModel[k]>;
};

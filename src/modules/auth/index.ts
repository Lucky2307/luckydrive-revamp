import { Elysia } from "elysia";

import { AuthModel } from "./model";
import { Auth } from "./service";

/** Registered as a reference model so the route can reference it by name. */
const AuthModels = new Elysia({ name: "Auth.Model" }).model(AuthModel);

export const auth = new Elysia()
	.post(
		'/login',
		async ({ body }) => {
			const response = await Auth.signIn(body)

			return response
		}, {
			body: AuthModel.SignInBody,
			response: {
				200: AuthModel.SignInResponse,
				400: AuthModel.SignInInvalid
			}
		}
	)
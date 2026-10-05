import { Elysia } from "elysia";

import { AddUserModel } from "./model";
import { AddUser } from "./service";
import { auth } from "../../middleware/auth";

/** Registered as a reference model so the route can reference it by name. */
const AuthModels = new Elysia({ name: "AddUser.Model" }).model(AddUserModel);

export const createUser = new Elysia()
	.use(auth)
	.onBeforeHandle(({ userId, status }) => {
		if (userId != 1) return status(401, "Unauthorized");
	})
	.post(
		'/admin/create-user',
		async ({ body }) => {
			const response = await AddUser.createUser(body)

			return response satisfies AddUserModel["AddUserResponse"];
		}, {
			body: AddUserModel.AddUserBody,
			response: {
				200: AddUserModel.AddUserResponse,
			}
		}
	)
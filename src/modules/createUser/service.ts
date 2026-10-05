import { status } from "elysia";

import type { AddUserModel } from "./model";
import { db, User } from "../../db";

export abstract class AddUser {
  static async createUser(body: AddUserModel["AddUserBody"]) {
    const user = db
      .query(`
        INSERT INTO users(username, password, size_limit)
        VALUES (
          $username,
          $password,
          $size_limit
        )
        `)
      .run({
        $username: body.username,
        $password: await Bun.password.hash(body.password),
        $size_limit: body.sizeLimit
      });

    return "Success" as const satisfies AddUserModel["AddUserResponse"];
  }
}

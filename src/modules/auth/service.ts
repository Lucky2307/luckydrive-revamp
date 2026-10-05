import { status } from "elysia";

import type { AuthModel } from "./model";
import { db, User } from "../../db";

export abstract class Auth {
  static async signIn({ username, password }: AuthModel["SignInBody"]) {
    const user = db
      .query("SELECT id, password FROM users WHERE username = ? LIMIT 1")
      .as(User)
      .get(username);

    if (!user)
      throw status(
        400,
        "Invalid username/password" satisfies AuthModel["SignInInvalid"],
      );

    if (!(await Bun.password.verify(password, user.password)))
      throw status(
        400,
        "Invalid username/password" satisfies AuthModel["SignInInvalid"],
      );

    const token = Bun.randomUUIDv7();
    const expires_at = new Date();
    expires_at.setMonth(expires_at.getMonth() + 1);

    db.query(
      "INSERT INTO sessions(user_id, access_token, expires_at) VALUES ($user_id, $access_token, $expires_at)",
    ).run({
      $user_id: user.id,
      $access_token: token,
      $expires_at: expires_at.toISOString(),
    });

    return {
      username,
      access_token: token,
    };
  }
}

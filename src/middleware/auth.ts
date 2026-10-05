import { Elysia } from "elysia";
import { db, Session } from "../db";

export const auth = new Elysia()
  .onBeforeHandle(({ headers, status }) => {
    if (!headers.token) return status(401, "Unauthorized");
  })
  .resolve({ as: "scoped" }, ({ headers, status }) => {
    const session = db
      .query(
        `SELECT user_id FROM sessions
        WHERE access_token = $access_token AND expires_at > $now
        ORDER BY expires_at DESC
        LIMIT 1`,
      )
      .as(Session)
      .get({ $access_token: headers.token!, $now: new Date().toISOString() });

    if (!session) return status(401, "Unauthorized");

    return { userId: session.user_id };
  });

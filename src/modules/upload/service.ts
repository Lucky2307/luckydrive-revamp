import { status } from "elysia";
import type { UploadModel } from "./model";
import { db, User } from "../../db";

/**
 * Service — business logic, decoupled from the Elysia controller.
 * Uses `abstract class` + `static` so no instance is ever allocated.
 */
export abstract class Upload {
  static async upload(
		userId: number,
    body: UploadModel["UploadBody"],
  ) {
    const user = db
      .query("SELECT size_limit FROM users WHERE id = ? LIMIT 1")
      .as(User)
      .get(userId);
    if (!user) throw status(401, "Account not found");

    const { size_limit: sizeLimit } = user;
    // userLimit stored in MB
    if (sizeLimit * (1024 ** 2) < body.videoSize)
      throw status(
        400,
        "File exceeds the maximum allowed size" satisfies UploadModel["UploadTooLarge"],
      );

    return {
      videoId: "",
      videoUploadUrl: "",
      thumbnailUploadUrl: "",
    };
  }
}

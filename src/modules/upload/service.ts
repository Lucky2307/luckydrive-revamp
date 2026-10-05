import { status } from "elysia";
import { randomInt } from "crypto";
import type { UploadModel } from "./model";
import { db, User } from "../../db";
import { getThumbnailUrl, getVideoUrl } from "../../utils/s3client";

const generateId = () => {
  let result = "";
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  const charactersLength = characters.length;
  for (
    let i = 0;
    i < parseInt(process.env.VIDEO_ID_LENGTH || "11", 10);
    i += 1
  ) {
    result += characters.charAt(randomInt(charactersLength));
  }
  return result;
};

export const getNewId = async () => {
  let id = "";

	// TODO: Implement video list database, check for duplicate there.
	// Replace in S3 if happens to generate same id for now.
	id = generateId();

  // let isExist = true;

  // while (isExist) {
    // id = generateId();
    // isExist = !!(await getByVideoId(id));
  // }

  return id;
};

/**
 * Service — business logic, decoupled from the Elysia controller.
 * Uses `abstract class` + `static` so no instance is ever allocated.
 */
export abstract class Upload {
  static async upload(userId: number, body: UploadModel["UploadBody"]) {
    const user = db
      .query("SELECT size_limit FROM users WHERE id = ? LIMIT 1")
      .as(User)
      .get(userId);
    if (!user) throw status(401, "Account not found");

    const { size_limit: sizeLimit } = user;
    // userLimit stored in MB
    if (sizeLimit * 1024 ** 2 < body.videoSize)
      throw status(
        400,
        `File exceeds the maximum allowed size of ${sizeLimit}MB` satisfies UploadModel["UploadTooLarge"],
      );

		const videoId = await getNewId();
    const [videoUploadUrl, thumbnailUploadUrl] = await Promise.all([
      getVideoUrl(videoId, body.videoSize),
      getThumbnailUrl(videoId, body.thumbnailSize),
    ]);

    return {
      videoId,
      videoUploadUrl,
      thumbnailUploadUrl,
    };
  }
}

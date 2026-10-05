import type { InsertModel } from "./model";

/**
 * Service — business logic, decoupled from the Elysia controller.
 * Uses `abstract class` + `static` so no instance is ever allocated.
 */
export abstract class Insert {
  static async insert(body: InsertModel["InsertBody"]) {
    // TODO: Implement insert video entry into database

    return {
      message: "Insert skipped",
      videoUrl: `https://${Bun.env.AWS_CLOUDFRONT_URL}/videos/${body.videoId}.mp4`,
    };
  }
}

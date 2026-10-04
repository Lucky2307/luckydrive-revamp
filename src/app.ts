import { Elysia } from "elysia";

import { auth } from "./modules/auth";
import { upload } from "./modules/upload";

/**
 * Root app instance — every module is composed here.
 * Add plugins, macros and global hooks alongside `use()`.
 */
export const app = new Elysia({ prefix: "/api" }).use(auth).use(upload);

import { Elysia } from "elysia";

import { auth } from "./modules/auth";
import { upload } from "./modules/upload";
import { insert } from "./modules/insert";

/**
 * Root app instance — every module is composed here.
 * Add plugins, macros and global hooks alongside `use()`.
 */
export const app = new Elysia({ prefix: "/api" }).use(auth).use(upload).use(insert);

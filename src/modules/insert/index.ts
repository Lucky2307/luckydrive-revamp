import { Elysia, status } from "elysia";

import { Insert } from "./service";
import { InsertModel } from "./model";
import { auth } from "../../middleware/auth";

/** Registered as a reference model so the route can reference it by name. */
const InsertModels = new Elysia({ name: "Insert.Model" }).model(InsertModel);

/**
 * Controller — an Elysia instance (1 instance = 1 controller).
 * Routing, validation and cookies live here; business logic lives in the service.
 */
export const insert = new Elysia()
  .use(InsertModels)
  .use(auth)
  .prefix("model", "insert.")
  .post("/insert", async ({ body }) => await Insert.insert(body), {
    headers: "insert.Headers",
    body: "insert.InsertBody",
    response: { 200: "insert.InsertResponse" },
  });

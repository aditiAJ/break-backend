import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { ok } from "../../utils/response.js";
import { requireMarshal } from "../../middlewares/auth.js";
import { getEventSettings, updateEventSettings } from "./settings.service.js";

const updateSchema = z.object({
  eventName: z.string().min(1).optional(),
  eventDate: z.string().optional(),
  eventTime: z.string().optional(),
  venue: z.string().optional(),
  registrationOpen: z.boolean().optional(),
  eventStarted: z.boolean().optional(),
});

export async function settingsRoutes(app: FastifyInstance): Promise<void> {
  // Public: anyone can read event settings (used by the public register page).
  app.get("/", async () => {
    const settings = await getEventSettings();
    return ok(settings, "Event settings");
  });

  // Marshal-only: update settings / toggle registration / start event.
  app.patch("/", { preHandler: requireMarshal }, async (request) => {
    const body = updateSchema.parse(request.body);
    const updated = await updateEventSettings(body);
    return ok(updated, "Settings updated");
  });
}

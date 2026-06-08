import { prisma } from "../../lib/prisma.js";

/** Fetch the single EventSettings row, creating it with defaults if absent. */
export async function getEventSettings() {
  const existing = await prisma.eventSettings.findFirst();
  if (existing) return existing;
  return prisma.eventSettings.create({ data: {} });
}

export interface UpdateSettingsInput {
  eventName?: string;
  eventDate?: string;
  eventTime?: string;
  venue?: string;
  registrationOpen?: boolean;
  eventStarted?: boolean;
}

export async function updateEventSettings(input: UpdateSettingsInput) {
  const current = await getEventSettings();
  return prisma.eventSettings.update({
    where: { id: current.id },
    data: input,
  });
}

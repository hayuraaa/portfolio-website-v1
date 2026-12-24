import { cacheLife, cacheTag } from "next/cache";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { experiences, type Experience } from "@/db/schema";

export const EXPERIENCES_TAG = "experiences";

const newestFirst = [desc(experiences.startOn), desc(experiences.id)];

/** For the public site. Invalidate with updateTag(EXPERIENCES_TAG). */
export async function getPublishedExperiences(): Promise<Experience[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(EXPERIENCES_TAG);
  return db.select().from(experiences).where(eq(experiences.isPublished, true)).orderBy(...newestFirst);
}

/** Uncached reads, for the admin panel. */
export async function listAllExperiences(): Promise<Experience[]> {
  return db.select().from(experiences).orderBy(...newestFirst);
}

export async function findExperience(id: number): Promise<Experience | null> {
  const [row] = await db.select().from(experiences).where(eq(experiences.id, id)).limit(1);
  return row ?? null;
}

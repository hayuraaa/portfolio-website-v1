import { cacheLife, cacheTag } from "next/cache";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { moments, type Moment } from "@/db/schema";

export const MOMENTS_TAG = "moments";

const newestFirst = [desc(moments.takenOn), desc(moments.id)];

/** For the public site. Invalidate with updateTag(MOMENTS_TAG). */
export async function getPublishedMoments(): Promise<Moment[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(MOMENTS_TAG);
  return db.select().from(moments).where(eq(moments.isPublished, true)).orderBy(...newestFirst);
}

/** Uncached reads, for the admin panel. */
export async function listAllMoments(): Promise<Moment[]> {
  return db.select().from(moments).orderBy(...newestFirst);
}

export async function findMoment(id: number): Promise<Moment | null> {
  const [row] = await db.select().from(moments).where(eq(moments.id, id)).limit(1);
  return row ?? null;
}

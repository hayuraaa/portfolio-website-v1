import { connection } from "next/server";
import { getActiveProfile, mediaUrl } from "@/lib/profile";

/** A stable address for the CV: always the file uploaded in Admin → Profil, or /about until there is one. */
export async function GET() {
  await connection();
  const profile = await getActiveProfile();
  // Relative Location: behind Nginx the app doesn't know its public host.
  return new Response(null, { status: 307, headers: { Location: mediaUrl(profile?.cvFile ?? null) ?? "/about", "Cache-Control": "no-store" } });
}

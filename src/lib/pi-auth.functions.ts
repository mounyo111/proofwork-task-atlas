import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const accessTokenInput = z.object({
  accessToken: z.string().trim().min(1).max(4096),
});

type VerifiedPiUser = { uid: string; username: string };

async function verifyPiAccessToken(accessToken: string): Promise<VerifiedPiUser> {
  const response = await fetch("https://api.minepi.com/v2/me", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/json",
    },
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new Error("Pi authentication could not be verified.");
  }

  const payload: unknown = await response.json();
  if (typeof payload !== "object" || payload === null) {
    throw new Error("Pi returned an invalid identity response.");
  }

  const record = payload as Record<string, unknown>;
  if (
    typeof record.uid !== "string" ||
    record.uid.trim().length < 1 ||
    record.uid.trim().length > 128 ||
    typeof record.username !== "string" ||
    record.username.trim().length < 1 ||
    record.username.trim().length > 64
  ) {
    throw new Error("Pi returned an invalid identity response.");
  }

  return { uid: record.uid.trim(), username: record.username.trim() };
}

async function getPiAccountEmail(uid: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(uid));
  const hex = Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
  return `pi-${hex}@users.proofwork.invalid`;
}

async function generatePiLoginToken(
  admin: Awaited<typeof import("@/integrations/supabase/client.server")>["supabaseAdmin"],
  email: string,
  expectedUserId?: string,
): Promise<{ tokenHash: string; userId: string }> {
  const { data, error } = await admin.auth.admin.generateLink({
    type: "magiclink",
    email,
  });

  const tokenHash = data?.properties?.hashed_token;
  const userId = data?.user?.id;

  if (error || !tokenHash || !userId || (expectedUserId && userId !== expectedUserId)) {
    throw new Error("A secure ProofWork session could not be created.");
  }

  return { tokenHash, userId };
}

/**
 * Pi sign-in creates a dedicated Supabase account for a verified Pi UID.
 * It never matches accounts by username or email and never merges identities.
 */
export const signInWithPi = createServerFn({ method: "POST" })
  .inputValidator(accessTokenInput)
  .handler(async ({ data }) => {
    const piUser = await verifyPiAccessToken(data.accessToken);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const email = await getPiAccountEmail(piUser.uid);

    const { data: identity, error: identityError } = await supabaseAdmin
      .from("pi_identities")
      .select("user_id")
      .eq("pi_uid", piUser.uid)
      .maybeSingle();

    if (identityError) {
      throw new Error("ProofWork could not retrieve the Pi account.");
    }

    let userId = identity?.user_id;

    if (userId) {
      const { data: account, error: accountError } =
        await supabaseAdmin.auth.admin.getUserById(userId);
      if (accountError || !account.user?.email) {
        throw new Error("The linked ProofWork account could not be retrieved.");
      }

      const login = await generatePiLoginToken(
        supabaseAdmin,
        account.user.email,
        userId,
      );

      const { error: updateError } = await supabaseAdmin
        .from("pi_identities")
        .update({ pi_username: piUser.username, updated_at: new Date().toISOString() })
        .eq("pi_uid", piUser.uid)
        .eq("user_id", userId);

      if (updateError) throw new Error("The Pi identity could not be refreshed.");
      return { tokenHash: login.tokenHash };
    }

    const { data: created, error: createError } =
      await supabaseAdmin.auth.admin.createUser({
        email,
        email_confirm: true,
        user_metadata: { auth_provider: "pi" },
      });

    let createdUser = created?.user ?? null;
    if (createError) {
      // A concurrent first sign-in may have created this deterministic account.
      const { data: existingLink, error: existingError } =
        await supabaseAdmin.auth.admin.generateLink({ type: "magiclink", email });
      if (existingError || !existingLink?.user?.id) {
        throw new Error("ProofWork could not create the Pi account.");
      }
      createdUser = existingLink.user;
    }

    if (!createdUser?.id) {
      throw new Error("ProofWork could not create the Pi account.");
    }
    userId = createdUser.id;

    const { error: insertError } = await supabaseAdmin.from("pi_identities").insert({
      user_id: userId,
      pi_uid: piUser.uid,
      pi_username: piUser.username,
    });

    if (insertError) {
      // Resolve a simultaneous insert only when it points to the same Supabase user.
      const { data: racedIdentity, error: racedReadError } = await supabaseAdmin
        .from("pi_identities")
        .select("user_id")
        .eq("pi_uid", piUser.uid)
        .maybeSingle();

      if (racedReadError || racedIdentity?.user_id !== userId) {
        throw new Error("The Pi identity could not be safely linked.");
      }
    }

    const login = await generatePiLoginToken(supabaseAdmin, email, userId);
    return { tokenHash: login.tokenHash };
  });

/**
 * Existing ProofWork users can link Pi only while authenticated to their current account.
 * No automatic email/username matching or account merging is performed.
 */
export const linkPiIdentity = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(accessTokenInput)
  .handler(async ({ data, context }) => {
    const piUser = await verifyPiAccessToken(data.accessToken);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const [byPiUid, byUserId] = await Promise.all([
      supabaseAdmin
        .from("pi_identities")
        .select("user_id")
        .eq("pi_uid", piUser.uid)
        .maybeSingle(),
      supabaseAdmin
        .from("pi_identities")
        .select("pi_uid")
        .eq("user_id", context.userId)
        .maybeSingle(),
    ]);

    if (byPiUid.error || byUserId.error) {
      throw new Error("ProofWork could not check the existing identity links.");
    }
    if (byPiUid.data && byPiUid.data.user_id !== context.userId) {
      throw new Error("This Pi account is already linked to another ProofWork account.");
    }
    if (byUserId.data && byUserId.data.pi_uid !== piUser.uid) {
      throw new Error("This ProofWork account already has a different Pi account linked.");
    }

    if (byPiUid.data || byUserId.data) {
      const { error } = await supabaseAdmin
        .from("pi_identities")
        .update({ pi_username: piUser.username, updated_at: new Date().toISOString() })
        .eq("user_id", context.userId);
      if (error) throw new Error("The Pi identity could not be updated.");
      return { linked: true, username: piUser.username };
    }

    const { error: insertError } = await supabaseAdmin.from("pi_identities").insert({
      user_id: context.userId,
      pi_uid: piUser.uid,
      pi_username: piUser.username,
    });

    if (insertError) {
      const { data: racedIdentity, error: racedReadError } = await supabaseAdmin
        .from("pi_identities")
        .select("user_id")
        .eq("pi_uid", piUser.uid)
        .maybeSingle();
      if (racedReadError || racedIdentity?.user_id !== context.userId) {
        throw new Error("The Pi identity could not be safely linked.");
      }
    }

    return { linked: true, username: piUser.username };
  });

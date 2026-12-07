import { z } from "zod";

/**
 * All environment access goes through this module. Values are validated once at
 * module load so a misconfigured deploy fails fast instead of rendering bad URLs.
 *
 * NEXT_PUBLIC_* variables are inlined at build time, so each one must be referenced
 * explicitly (no dynamic `process.env[key]` lookups).
 */
const envSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z
    .url({ message: "NEXT_PUBLIC_SITE_URL must be an absolute URL" })
    .transform((value) => value.replace(/\/+$/, ""))
    .default("http://localhost:3000"),
  /**
   * "true" lets search engines index the site. Anything else keeps it hidden,
   * which is the default while this is a demo (decision D12).
   */
  NEXT_PUBLIC_ALLOW_INDEXING: z
    .string()
    .trim()
    .optional()
    .transform((value) => value === "true"),
});

const parsed = envSchema.safeParse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_ALLOW_INDEXING: process.env.NEXT_PUBLIC_ALLOW_INDEXING,
});

if (!parsed.success) {
  const issues = parsed.error.issues
    .map((issue) => `  ${issue.path.join(".")}: ${issue.message}`)
    .join("\n");
  throw new Error(`Invalid environment configuration:\n${issues}`);
}

export const env = parsed.data;

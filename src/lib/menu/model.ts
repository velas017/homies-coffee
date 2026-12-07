import { z } from "zod";

/**
 * The shape of the menu. The same schema will validate what the owners save
 * from their editor in phase 2, so the page can never render a broken record.
 */
const slug = z
  .string()
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "lowercase words joined by hyphens");

export const menuItemSchema = z.object({
  id: slug,
  name: z.string().trim().min(1).max(60),
  /** What is in it, as the menu words it. */
  description: z.string().trim().min(1).max(140).nullable(),
  /** One price, or one per size, in cents. */
  prices: z.array(z.number().int().positive()).min(1).max(2),
  /** A key of menuImages in content/images.ts. */
  image: z.string().nullable(),
  soldOut: z.boolean(),
});

export const menuSectionSchema = z.object({
  id: slug,
  name: z.string().trim().min(1).max(40),
  /** The short name on the jump buttons. */
  shortName: z.string().trim().min(1).max(12),
  /** The sizes the two prices stand for, in order. Null when items have one price. */
  sizes: z.tuple([z.string().min(1), z.string().min(1)]).nullable(),
  /** The line printed beside the section name, such as "Iced, 12 oz / 16 oz". */
  sizeNote: z.string().trim().min(1).nullable(),
  /** "extra" items are charges added to a drink and show as "+$0.75". */
  kind: z.enum(["drink", "extra"]),
  items: z.array(menuItemSchema).min(1),
});

export const menuSchema = z
  .array(menuSectionSchema)
  .min(1)
  .superRefine((sections, ctx) => {
    const seen = new Set<string>();
    for (const id of sections.flatMap((s) => [s.id, ...s.items.map((i) => i.id)])) {
      if (seen.has(id)) ctx.addIssue({ code: "custom", message: `Duplicate id "${id}"` });
      seen.add(id);
    }
    for (const section of sections) {
      for (const item of section.items) {
        if (item.prices.length === 2 && !section.sizes) {
          ctx.addIssue({
            code: "custom",
            message: `"${item.name}" has two prices but "${section.name}" names no sizes`,
          });
        }
      }
    }
  });

export type MenuItem = z.infer<typeof menuItemSchema>;
export type MenuSection = z.infer<typeof menuSectionSchema>;

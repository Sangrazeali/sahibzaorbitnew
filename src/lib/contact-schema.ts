import { z } from "zod";

export const HELP_OPTIONS = [
  "New product",
  "Existing product",
  "Design",
  "Staff augmentation",
  "Other",
] as const;

export const BUDGET_OPTIONS = [
  "Under $25k",
  "$25k – $50k",
  "$50k – $100k",
  "$100k – $250k",
  "$250k+",
] as const;

export const contactSchema = z.object({
  name: z.string().min(2, "Tell us your name."),
  email: z.string().email("Enter a valid email address."),
  company: z.string().optional(),
  help: z.enum(HELP_OPTIONS, { message: "Pick the closest option." }),
  budget: z.string().optional(),
  message: z.string().min(10, "A sentence or two about your project helps us reply well."),
});

export type ContactInput = z.infer<typeof contactSchema>;

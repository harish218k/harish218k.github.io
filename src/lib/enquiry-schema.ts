import { z } from "zod";

export const PLAN_VALUES = ["starter", "growth", "seo-geo", "custom"] as const;

const noAngle = (s: string) => !/[<>]/.test(s);

export const enquirySchema = z.object({
  fullName: z
    .string({ error: "Please enter your full name." })
    .trim()
    .min(2, "Please enter your full name.")
    .max(80, "Name is too long.")
    .refine(noAngle, "Please remove < and > characters."),
  businessName: z
    .string({ error: "Please enter your business name." })
    .trim()
    .min(2, "Please enter your business name.")
    .max(120, "Business name is too long.")
    .refine(noAngle, "Please remove < and > characters."),
  email: z.string({ error: "Please enter a valid email address." }).trim().toLowerCase().max(160).email("Please enter a valid email address."),
  whatsapp: z
    .string({ error: "Enter a valid WhatsApp number (10-15 digits, country code optional)." })
    .trim()
    .transform((v) => v.replace(/[\s()-]/g, ""))
    .refine((v) => /^\+?\d{10,15}$/.test(v), "Enter a valid WhatsApp number (10-15 digits, country code optional)."),
  website: z
    .string({ error: "Please enter a valid website URL." })
    .trim()
    .max(200, "Website URL is too long.")
    .optional()
    .or(z.literal(""))
    .refine((v) => {
      if (!v) return true;
      try {
        const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
        return u.hostname.includes(".");
      } catch {
        return false;
      }
    }, "Please enter a valid website URL, e.g. yourbusiness.com."),
  location: z
    .string({ error: "Please enter your business location." })
    .trim()
    .min(2, "Please enter your business location.")
    .max(120, "Location is too long.")
    .refine(noAngle, "Please remove < and > characters."),
  plan: z.enum(PLAN_VALUES, { message: "Please choose a package." }),
  message: z
    .string({ error: "Please tell me a little about your requirements (at least 10 characters)." })
    .trim()
    .min(10, "Please tell me a little about your requirements (at least 10 characters).")
    .max(2000, "Message is too long (2000 characters max)."),
  consent: z.literal(true, { message: "Please agree to be contacted about your enquiry." }),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
export type EnquiryField = keyof EnquiryInput;

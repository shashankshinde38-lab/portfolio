import { z } from "zod";
import { normalizeWhatsAppPhone } from "../../../shared/whatsapp-phone";

export const enquiryStatuses = ["new", "read", "resolved"] as const;
export type EnquiryStatus = (typeof enquiryStatuses)[number];

export const enquiryCreateSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(160),
  mobile: z
    .string()
    .trim()
    .max(30, "Mobile number is too long")
    .optional()
    .or(z.literal(""))
    .refine((v) => !v || !!normalizeWhatsAppPhone(v), "Enter a 10-digit Indian number or include your international country code."),
  message: z.string().trim().min(1, "Message is required").max(1000, "Message cannot exceed 1000 characters"),
  reason: z.string().trim().max(100).optional(),
  website: z.string().trim().max(0).optional(),
  image_url: z.string().trim().max(2000).optional().or(z.literal("")).or(z.null()),
  image_data: z.string().optional().or(z.literal("")).or(z.null()),
});

export const enquiryStatusSchema = z.object({
  status: z.enum(enquiryStatuses),
});

export const enquiryIdSchema = z.string().uuid();

export type Enquiry = {
  id: string;
  name: string;
  email: string;
  mobile: string | null;
  message: string;
  reason?: string | null;
  image_url?: string | null;
  status: EnquiryStatus;
  created_at: string;
};

export function normalizeStatus(value: unknown): EnquiryStatus {
  return enquiryStatuses.includes(value as EnquiryStatus) ? (value as EnquiryStatus) : "new";
}

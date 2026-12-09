import { z } from "zod"

const optionalField = (max: number) => z.string().trim().max(max).optional()

export const rampInquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().max(254).email(),
  subject: z.string().trim().min(2).max(160),
  message: z.string().trim().min(2).max(4000),
  company: optionalField(160),
  phone: optionalField(40),
  location: optionalField(160),
  bays: z.string().regex(/^(?:[1-9][0-9]{0,3})?$/).optional(),
  consent: z.literal("on"),
  website: z.literal("").optional(),
})

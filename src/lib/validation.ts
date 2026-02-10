import { z } from "zod";

const ukPhoneRegex = /^[+()\d\s-]{7,20}$/;

export const bookingSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  phone: z.string().trim().regex(ukPhoneRegex, "Please enter a valid phone number."),
  email: z.string().trim().email("Please enter a valid email address."),
  preferredArea: z.string().trim().min(2, "Please choose a preferred area."),
  preferredDateTime: z.string().trim().min(4, "Please choose a date and time."),
  message: z.string().trim().max(1200, "Message is too long.").optional(),
});

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  phone: z.string().trim().regex(ukPhoneRegex, "Please enter a valid phone number."),
  email: z.string().trim().email("Please enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(10, "Please provide a little more detail.")
    .max(2000, "Message is too long."),
});

export type BookingInput = z.infer<typeof bookingSchema>;
export type EnquiryInput = z.infer<typeof enquirySchema>;

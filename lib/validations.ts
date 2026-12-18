import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Website Development",
  "App Development",
  "Meta Ads",
  "SEO",
  "Google My Business (GMB)",
  "Other",
] as const;

export const BUDGET_OPTIONS = [
  "<₹25k",
  "₹25k–₹50k",
  "₹50k–₹1L",
  "₹1L+",
] as const;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid phone or WhatsApp number.")
    .max(20, "Phone number is too long.")
    .regex(/^[+\d\s()-]{8,20}$/, "Phone number contains invalid characters."),
  service: z.string().trim().min(1, "Please select a service."),
  budget: z.string().trim().min(1, "Please select an estimated budget."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your project (at least 10 characters).")
    .max(2000, "Message must be under 2000 characters."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const consultationFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100),
  email: z.string().trim().email("Please enter a valid email."),
  phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid phone number.")
    .max(20),
  preferredDate: z.string().trim().min(1, "Please choose a preferred date."),
  preferredTime: z.string().trim().min(1, "Please choose a preferred time slot."),
});

export type ConsultationFormValues = z.infer<typeof consultationFormSchema>;

import { z } from "zod";

const indianPhoneRegex = /^(?:\+?91[\s-]?)?[6-9]\d{9}$/;

export const leadFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(60, "Name is too long."),
  phone: z
    .string()
    .trim()
    .refine((value) => indianPhoneRegex.test(value.replace(/\s+/g, "")), {
      message: "Enter a valid 10-digit mobile number.",
    }),
  brandModel: z
    .string()
    .trim()
    .min(2, "Enter your car brand or model.")
    .max(80, "Brand or model is too long."),
  service: z.string().trim().min(2, "Select the service you need."),
  branch: z.string().trim().min(2, "Select your preferred branch."),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little about the issue.")
    .max(500, "Message is too long."),
});

export type LeadFormValues = z.infer<typeof leadFormSchema>;

export const initialLeadFormValues: LeadFormValues = {
  name: "",
  phone: "",
  brandModel: "",
  service: "",
  branch: "",
  message: "",
};

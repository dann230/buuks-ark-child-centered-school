import { z } from "zod";

const opt = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));

export const admissionSchema = z.object({
  parentName: z.string().trim().min(2, "Please enter your name").max(120),
  childName: z.string().trim().min(1, "Please enter your child's name").max(120),
  childAge: z.string().trim().min(1, "Please enter your child's age").max(20),
  classApplying: z.string().trim().min(1, "Please choose a class").max(60),
  phone: z.string().trim().regex(/^[+\d][\d\s()-]{6,19}$/, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: opt(2000),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: opt(20),
  subject: z.string().trim().min(2, "Please add a subject").max(150),
  message: z.string().trim().min(5, "Please write a short message").max(2000),
});

export type AdmissionInput = z.infer<typeof admissionSchema>;
export type ContactInput = z.infer<typeof contactSchema>;

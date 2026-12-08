import { createServerFn } from "@tanstack/react-start";
import { admissionSchema, contactSchema } from "./enquiry-schema";
import { insertEnquiry } from "./enquiries.server";

export const submitAdmission = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => admissionSchema.parse(d))
  .handler(async ({ data }) => {
    await insertEnquiry({
      kind: "admission",
      parent_name: data.parentName,
      child_name: data.childName,
      child_age: data.childAge,
      class_applying: data.classApplying,
      phone: data.phone,
      email: data.email,
      message: data.message || null,
    });
    return { ok: true as const };
  });

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    await insertEnquiry({
      kind: "contact",
      parent_name: data.name,
      email: data.email,
      phone: data.phone || null,
      subject: data.subject,
      message: data.message,
    });
    return { ok: true as const };
  });

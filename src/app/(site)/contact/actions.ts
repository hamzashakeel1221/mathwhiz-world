"use server";

import { submitContact, type ContactResult } from "@/lib/contact";
import { clientIp, hashIp } from "@/lib/request";

export type ContactState = ContactResult | { ok: null };

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const raw = {
    name: formData.get("name") ?? "",
    email: formData.get("email") ?? "",
    interest: formData.get("interest") ?? "",
    message: formData.get("message") ?? "",
    website: formData.get("website") ?? "",
  };
  return submitContact(raw, hashIp(await clientIp()));
}

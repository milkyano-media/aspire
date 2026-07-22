import { ghlFetch } from "./client";

export interface CreateContactInput {
  firstName: string;
  lastName?: string;
  email: string;
  phone: string;
  city?: string;
  tags?: string[];
}

export async function createContact(data: CreateContactInput) {
  return ghlFetch("/contacts/", {
    method: "POST",
    body: JSON.stringify({
      locationId: process.env.GHL_LOCATION_ID,

      firstName: data.firstName,
      lastName: data.lastName,

      email: data.email,
      phone: data.phone,

      city: data.city,

      tags: data.tags ?? ["Website"],
    }),
  });
}
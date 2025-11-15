"use server";

import { API_KEY, BASE_URL } from "./env";

type LeadData = {
  first_name: string;
  last_name: string;
  phone_number: string;
  email: string;
};

interface CreateLeadPayload {
  organization_id: string;
  lead_data: LeadData;
  source: string;
}

export async function createContact(
  data: LeadData,
  source: string,
): Promise<unknown> {
  const payload: CreateLeadPayload = {
    organization_id: "f28e41e8-e856-42fa-b8f8-ad0ebe00d45b",
    lead_data: {
      first_name: data.first_name,
      last_name: data.last_name,
      phone_number: data.last_name,
      email: data.email,
    },
    source,
  };

  const res = await fetch(`${BASE_URL}/objects/leads`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to create lead: ${res.status} ${text}`);
  }

  return res.json();
}

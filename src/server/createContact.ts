"use server";

import { API_KEY, BASE_URL } from "./env";

type LeadData = {
  first_name: string;
  last_name: string;
  phone_number: string;
  email: string;
  interest_level?: number;
  profession?: string;
};

interface CreateLeadPayload {
  organization_id: string;
  lead_data: LeadData;
  source: string;
}

interface Lead {
  id: string;
  organization_id: string;
  lead_data: LeadData;
  channels: unknown[]; // adjust if you know the exact shape
  source: string;
  created_at: string; // ISO date string
  updated_at: string; // ISO date string
  deleted_at: string | null;
}

interface CreateLeadResponse {
  success: boolean;
  data: Lead;
  meta: {
    message: string;
  };
}

export async function createContact(
  data: LeadData,
  source: string,
): Promise<CreateLeadResponse> {
  const payload: CreateLeadPayload = {
    organization_id: "f28e41e8-e856-42fa-b8f8-ad0ebe00d45b",
    lead_data: {
      first_name: data.first_name,
      last_name: data.last_name,
      phone_number: data.phone_number,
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

  const r: CreateLeadResponse = await res.json();

  console.log(r, "AAAAAAAAAAAAAAA");

  return r;
}

import type { ApiResponse, ContactPayload } from "../types";

const ENDPOINT = "/api/contact";
const SIMULATE_DELAY = 1200;

export async function submitContact(payload: ContactPayload): Promise<ApiResponse> {
  // Simulate network request — swap with real fetch() for production
  await new Promise((res) => setTimeout(res, SIMULATE_DELAY));

  if (!payload.email.includes("@")) {
    return { ok: false, error: "Invalid email address." };
  }

  // eslint-disable-next-line no-console
  console.info("[API] Contact submitted:", ENDPOINT, payload);

  return { ok: true };
}

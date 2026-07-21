import type { ApiResponse, NewsletterPayload } from "../types";

const ENDPOINT = "/api/newsletter";
const SIMULATE_DELAY = 800;

export async function subscribeNewsletter(payload: NewsletterPayload): Promise<ApiResponse> {
  await new Promise((res) => setTimeout(res, SIMULATE_DELAY));

  if (!payload.email.includes("@")) {
    return { ok: false, error: "Invalid email address." };
  }

  // eslint-disable-next-line no-console
  console.info("[API] Newsletter subscription:", ENDPOINT, payload);

  return { ok: true };
}

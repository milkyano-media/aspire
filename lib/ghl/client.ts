const GHL_BASE_URL = "https://services.leadconnectorhq.com";

export const ghlHeaders = {
  Authorization: `Bearer ${process.env.GHL_API_KEY}`,
  Version: "2021-07-28",
  "Content-Type": "application/json",
};

export async function ghlFetch(
  endpoint: string,
  options: RequestInit = {}
) {
  const response = await fetch(`${GHL_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      ...ghlHeaders,
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(
      error.message || `GHL API Error (${response.status})`
    );
  }

  return response.json();
}
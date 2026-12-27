import { API_BASE_URL } from "./skyApi";

export type HistoryItem = {
  id: string;
  emotion: string;
  intensity: number;
  message: string | null;
  createdAt: string;
};

/** Newest first. Throws an Error with .status when the request fails. */
export async function fetchHistory(
  sessionId: string,
  limit = 30
): Promise<HistoryItem[]> {
  const url = `${API_BASE_URL}/check-in/history?sessionId=${encodeURIComponent(
    sessionId
  )}&limit=${limit}`;
  const res = await fetch(url);

  if (!res.ok) {
    throw Object.assign(new Error("history failed"), {
      status: res.status,
    });
  }

  const data = (await res.json()) as { items?: HistoryItem[] };
  return data.items ?? [];
}

/** Permanently removes the session, its check-ins, feedback and shared stories. */
export async function deleteMyData(sessionId: string): Promise<void> {
  const res = await fetch(
    `${API_BASE_URL}/session/${encodeURIComponent(sessionId)}`,
    { method: "DELETE" }
  );

  if (!res.ok) throw new Error("delete failed");
}

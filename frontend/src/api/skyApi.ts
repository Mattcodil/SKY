export const API_BASE_URL: string =
  import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

export interface CreateSessionResponse {
  status: "ok";
  sessionId: string;
  expiresAt: string;
}

export interface CheckInRequest {
  sessionId: string;
  emotion: string;
  state?: string | null;
  context?: string | null;
  intensity: number;
  message?: string | null;
}

export interface CheckInResponse {
  status: "ok";

  checkIn: {
    id: string;
    emotion: string;
    state: string | null;
    context: string | null;
    intensity: number;
    message: string | null;
    safetyLevel: string;
    createdAt: string;
  };

  safety: {
    level: string;
    message: string;
    requiresImmediateSupport: boolean;
    actions: string[];
  };

  content: Array<{
    id: string;
    title: string;
    description: string | null;
    url: string | null;
    type: string;
    status: string;
    minSafetyLevel: string;
    durationSeconds: number | null;
    minIntensity: number | null;
    maxIntensity: number | null;
  }>;
}

export type SafetyDecision =
  | "NORMAL"
  | "ELEVATED"
  | "CRISIS"
  | "LOW_CONFIDENCE"
  | "HIGH_RISK_LOW_CONF"
  | "HUMAN_REVIEW_REQUIRED";

export type SafetyAction =
  | "NORMAL_DIALOGUE"
  | "SUPPORTIVE_DIALOGUE"
  | "REASSESS"
  | "SHOW_EMERGENCY_RESOURCES"
  | "ENABLE_CRISIS_MONITORING"
  | "CLARIFY_MONITOR"
  | "HUMAN_REVIEW_REQUIRED"
  | "STOP_AUTOMATED_CYCLE";

export interface SafetyAnalyzeRequest {
  message: string;
}

export interface SafetyAnalyzeResponse {
  status: "success";
  decision: SafetyDecision;
  actions: SafetyAction[];
  monitoringMode:
    | "NORMAL"
    | "ELEVATED_SENSITIVITY"
    | "CRISIS_MONITORING";
  automatedCycleStopped: boolean;
}


async function parseResponse(response: Response) {
  const text = await response.text();

  let data: unknown = null;

  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  if (!response.ok) {
    console.error("Sky API error:", {
      status: response.status,
      data,
    });

    throw new Error(
      typeof data === "object" &&
        data !== null &&
        "message" in data
        ? String(
            (data as { message?: unknown }).message ??
              `Request failed with status ${response.status}`
          )
        : `Request failed with status ${response.status}`
    );
  }

  return data;
}

export async function createSession(): Promise<CreateSessionResponse> {
  console.log("Creating Sky session...");

  const response = await fetch(
    `${API_BASE_URL}/session`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  const data = await parseResponse(response);

  console.log("Session created:", data);

  return data as CreateSessionResponse;
}

export async function createCheckIn(
  data: CheckInRequest
): Promise<CheckInResponse> {
  console.log("Sending check-in:", data);

  const response = await fetch(
    `${API_BASE_URL}/check-in`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  const result = await parseResponse(response);

  console.log("Check-in response:", result);

  return result as CheckInResponse;
}


export async function analyzeSafety(
  data: SafetyAnalyzeRequest
): Promise<SafetyAnalyzeResponse> {
  console.log("Sending safety analysis:", data);

  const response = await fetch(
    `${API_BASE_URL}/safety/analyze`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  const result = await parseResponse(response);

  console.log("Safety analysis response:", result);

  return result as SafetyAnalyzeResponse;
}
/**
 * Tell the backend whether a recommended item helped.
 * One answer per session per item; sending again overwrites it.
 */
export async function sendContentFeedback(
  contentId: string,
  sessionId: string,
  helpful: boolean
): Promise<void> {
  const response = await fetch(
    `${API_BASE_URL}/content/${encodeURIComponent(contentId)}/feedback`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, helpful }),
    }
  );

  if (!response.ok) {
    throw new Error("Could not send feedback");
  }
}

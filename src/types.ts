export enum AppPortal {
  RUNNER = "RUNNER",
  SENDER = "SENDER",
  ADMIN = "ADMIN",
  LIVE_TRACKING = "LIVE_TRACKING"
}

export interface Message {
  id: string;
  sender: "client" | "runner" | "admin" | "system";
  text: string;
  timestamp: string;
}

export interface Errand {
  id: string;
  title: string;
  reward: number;
  distance: number; // in km
  category: "food" | "docs" | "laundry" | "groceries" | "pharmacy" | "market" | "queue" | "print" | "delivery";
  urgency: "normal" | "urgent";
  timeLeft?: string;
  status: "available" | "in_transit" | "completed" | "disputed" | "awaiting_runner";
  runnerId?: string;
  runnerName?: string;
  runnerPhone?: string;
  runnerVehicle?: string;
}

export interface FraudAlert {
  id: string;
  type: string;
  runnerId: string;
  description: string;
  timestamp: string;
  critical: boolean;
  status: "active" | "dismissed" | "investigating";
}

export interface VerificationRequest {
  id: string;
  name: string;
  documentType: string;
  status: "pending" | "approved" | "rejected";
  fileUrl: string;
}

export interface Dispute {
  id: string;
  errandId: string;
  clientName: string;
  runnerName: string;
  clientClaim: string;
  runnerDefense: string;
  evidenceUrl: string;
  messages: Message[];
  status: "active" | "resolved";
}

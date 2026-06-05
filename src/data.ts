import { Errand, FraudAlert, Dispute, VerificationRequest } from "./types";

export const initialAvailableErrands: Errand[] = [
  {
    id: "err-1",
    title: "Delivery to Faculty of Arts",
    reward: 2500,
    distance: 1.2,
    category: "delivery",
    urgency: "urgent",
    timeLeft: "15 mins left",
    status: "available"
  },
  {
    id: "err-2",
    title: "Pick up from Tech Hub",
    reward: 1200,
    distance: 2.5,
    category: "docs",
    urgency: "normal",
    timeLeft: "Flexible",
    status: "available"
  },
  {
    id: "err-3",
    title: "Mama Cass to Block A",
    reward: 800,
    distance: 0.8,
    category: "food",
    urgency: "normal",
    timeLeft: "30 mins",
    status: "available"
  },
  {
    id: "err-4",
    title: "Grocery Pickup (Shoprite)",
    reward: 10000,
    distance: 3.4,
    category: "groceries",
    urgency: "normal",
    timeLeft: "45 mins",
    status: "in_transit"
  },
  {
    id: "err-5",
    title: "Document Drop-off (VI)",
    reward: 5000,
    distance: 4.2,
    category: "docs",
    urgency: "normal",
    timeLeft: "1 hour",
    status: "in_transit"
  },
  {
    id: "err-active-1",
    title: "Food from Bukka",
    reward: 1500,
    distance: 1.1,
    category: "food",
    urgency: "normal",
    timeLeft: "15 mins away",
    status: "in_transit"
  },
  {
    id: "err-active-2",
    title: "Pick up documents",
    reward: 2000,
    distance: 2.8,
    category: "docs",
    urgency: "normal",
    timeLeft: "VI Branch",
    status: "awaiting_runner"
  }
];

export const initialFraudAlerts: FraudAlert[] = [
  {
    id: "alert-1",
    type: "Impossible Speed",
    runnerId: "#8842",
    description: "Runner ID #8842 moved 15km in 3 mins.",
    timestamp: "2m ago",
    critical: true,
    status: "active"
  },
  {
    id: "alert-2",
    type: "Suspicious Account",
    runnerId: "#3291",
    description: "Multiple failed login attempts from IP.",
    timestamp: "15m ago",
    critical: false,
    status: "active"
  }
];

export const initialVerifications: VerificationRequest[] = [
  {
    id: "verify-1",
    name: "John Doe",
    documentType: "Govt ID Uploaded",
    status: "pending",
    fileUrl: "https://lh3.googleusercontent.com/..."
  }
];

export const initialDisputes: Dispute[] = [
  {
    id: "ERR-992",
    errandId: "err-dis-992",
    clientName: "Bolu (Client)",
    runnerName: "David O.",
    clientClaim: "The package was left at the wrong door!",
    runnerDefense: "I left it exactly where the pin was. Check the photo.",
    evidenceUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDoTig5BqlZX05MB0Lsy2jbGANonnVwCpygKdDh6Jxot_WGQUwRj7UXisROjuinmBEoW1JGZElfdgFKZ5lVzDF0CVlOaBYTIFn4gOBjVaDXRjpa7ekcGxq8wbZeHjcKKslkV68EWnzys5QnhFwsqr6EkM3lIkw2lPQB7VDgLeqE761ovJge08LMdtQfATrEsqsKToHOx6r5EGIso6p1k763E-fMlc72Z2NejqzXs0ATo3aVZbCLMM_wiwR1ExtEhOlcE7ekbOMv8KU",
    status: "active",
    messages: [
      {
        id: "m1",
        sender: "client",
        text: "The package was left at the wrong door!",
        timestamp: "10:38 AM"
      },
      {
        id: "m2",
        sender: "runner",
        text: "I left it exactly where the pin was. Check the photo.",
        timestamp: "10:40 AM"
      }
    ]
  }
];

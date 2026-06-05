import { useState, useEffect } from "react";
import { AppPortal, Errand, FraudAlert, Dispute, VerificationRequest } from "./types";
import {
  initialAvailableErrands,
  initialFraudAlerts,
  initialVerifications,
  initialDisputes
} from "./data";
import Header from "./components/Header";
import BottomNav from "./components/BottomNav";
import RunnerBoard from "./components/RunnerBoard";
import SenderHome from "./components/SenderHome";
import AdminConsole from "./components/AdminConsole";
import LiveTracking from "./components/LiveTracking";

export default function App() {
  // Current structural portals: SENDER, RUNNER, ADMIN, LIVE_TRACKING
  const [currentPortal, setCurrentPortal] = useState<AppPortal>(() => {
    const saved = localStorage.getItem("swifterrand_portal");
    return saved ? (saved as AppPortal) : AppPortal.SENDER;
  });

  // Sender perspective tab: explore (Grid), wallet (Escrow balance), post (New errand)
  const [senderTab, setSenderTab] = useState<string>(() => {
    const saved = localStorage.getItem("swifterrand_sender_tab");
    return saved ? saved : "explore";
  });

  // Core synchronized application state definitions
  const [errands, setErrands] = useState<Errand[]>(() => {
    const saved = localStorage.getItem("swifterrand_errands");
    return saved ? JSON.parse(saved) : initialAvailableErrands;
  });

  const [alerts, setAlerts] = useState<FraudAlert[]>(() => {
    const saved = localStorage.getItem("swifterrand_alerts");
    return saved ? JSON.parse(saved) : initialFraudAlerts;
  });

  const [verifications, setVerifications] = useState<VerificationRequest[]>(() => {
    const saved = localStorage.getItem("swifterrand_verifications");
    return saved ? JSON.parse(saved) : initialVerifications;
  });

  const [disputes, setDisputes] = useState<Dispute[]>(() => {
    const saved = localStorage.getItem("swifterrand_disputes");
    return saved ? JSON.parse(saved) : initialDisputes;
  });

  // Fintech Wallets
  const [walletBalance, setWalletBalance] = useState<number>(() => {
    const saved = localStorage.getItem("swifterrand_wallet_bal");
    return saved ? Number(saved) : 45000;
  });

  const [escrowBalance, setEscrowBalance] = useState<number>(() => {
    const saved = localStorage.getItem("swifterrand_escrow_bal");
    return saved ? Number(saved) : 15000;
  });

  const [runnerEarnings, setRunnerEarnings] = useState<number>(() => {
    const saved = localStorage.getItem("swifterrand_runner_earn");
    return saved ? Number(saved) : 7500;
  });

  const [onlineState, setOnlineState] = useState<boolean>(() => {
    const saved = localStorage.getItem("swifterrand_online_state");
    return saved ? saved === "true" : true;
  });

  // Track active delivery for single active live tracking screen
  const [activeTrackingErrandId, setActiveTrackingErrandId] = useState<string | null>(() => {
    return localStorage.getItem("swifterrand_active_tracking_id");
  });

  // Success Notification banner
  const [notification, setNotification] = useState<string | null>(null);

  // Sync to standard local persistence
  useEffect(() => {
    localStorage.setItem("swifterrand_portal", currentPortal);
    localStorage.setItem("swifterrand_sender_tab", senderTab);
    localStorage.setItem("swifterrand_errands", JSON.stringify(errands));
    localStorage.setItem("swifterrand_alerts", JSON.stringify(alerts));
    localStorage.setItem("swifterrand_verifications", JSON.stringify(verifications));
    localStorage.setItem("swifterrand_disputes", JSON.stringify(disputes));
    localStorage.setItem("swifterrand_wallet_bal", String(walletBalance));
    localStorage.setItem("swifterrand_escrow_bal", String(escrowBalance));
    localStorage.setItem("swifterrand_runner_earn", String(runnerEarnings));
    localStorage.setItem("swifterrand_online_state", String(onlineState));
    if (activeTrackingErrandId) {
      localStorage.setItem("swifterrand_active_tracking_id", activeTrackingErrandId);
    } else {
      localStorage.removeItem("swifterrand_active_tracking_id");
    }
  }, [
    currentPortal,
    senderTab,
    errands,
    alerts,
    verifications,
    disputes,
    walletBalance,
    escrowBalance,
    runnerEarnings,
    onlineState,
    activeTrackingErrandId
  ]);

  // Show a gorgeous non-intrusive glow notification
  const triggerNotification = (text: string) => {
    setNotification(text);
    setTimeout(() => {
      setNotification(null);
    }, 4500);
  };

  // HANDLER: Accept an errand as a Runner
  const handleAcceptErrand = (id: string) => {
    const matched = errands.find((e) => e.id === id);
    if (!matched) return;

    if (!onlineState) {
      triggerNotification("You must go online to accept available errands!");
      return;
    }

    // Set Errand status to in transit
    setErrands((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status: "in_transit", timeLeft: "Almost there" } : e))
    );

    setActiveTrackingErrandId(id);
    setCurrentPortal(AppPortal.LIVE_TRACKING);
    triggerNotification(`Accepted "${matched.title}" successfully! Directing to live GPS tracking map.`);
  };

  // HANDLER: Send a brand new Errand as Sender Bolu
  const handlePostErrand = (
    title: string,
    reward: number,
    category: string,
    urgency: "urgent" | "normal"
  ) => {
    if (walletBalance < reward) {
      triggerNotification("Insufficient Wallet Balance to lock reward amount in escrow!");
      return;
    }

    // Deduct from wallet, lock in Escrow
    setWalletBalance((prev) => prev - reward);
    setEscrowBalance((prev) => prev + reward);

    const newErrandObj: Errand = {
      id: `err-${Date.now()}`,
      title,
      reward,
      distance: Number((Math.random() * 3.5 + 0.5).toFixed(1)),
      category: category as any,
      urgency,
      timeLeft: urgency === "urgent" ? "12 mins left" : "Flexible",
      status: "available"
    };

    setErrands((prev) => [newErrandObj, ...prev]);
    triggerNotification(`Created "${title}" for ₦${reward.toLocaleString()}! Funding locked in Escrow AI.`);
  };

  // HANDLER: Wallet Actions
  const handleAddFunds = (amount: number) => {
    setWalletBalance((prev) => prev + amount);
    triggerNotification(`Wallet successfully funded with +₦${amount.toLocaleString()}!`);
  };

  const handleWithdrawFunds = (amount: number) => {
    setWalletBalance((prev) => prev - amount);
    triggerNotification(`Withdrew -₦${amount.toLocaleString()} directly to your GTBank account!`);
  };

  // HANDLER: Admin Operations
  const handleDismissAlert = (id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, status: "dismissed" } : a)));
    triggerNotification("Suspicious runner alert cleared safely.");
  };

  const handleInvestigateAlert = (id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, status: "investigating" } : a)));
    triggerNotification("Initiated telemetry logging for runner.");
  };

  const handleApproveVerification = (id: string) => {
    setVerifications((prev) => prev.filter((v) => v.id !== id));
    triggerNotification("John Doe's driver verification approved. Runner network upgraded.");
  };

  const handleResolveDispute = (id: string) => {
    const disp = disputes.find((d) => d.id === id);
    if (!disp) return;

    // Release the locked escrow to runner
    setEscrowBalance((prev) => Math.max(0, prev - 10000));
    setRunnerEarnings((prev) => prev + 10000);

    setDisputes((prev) => prev.map((d) => (d.id === id ? { ...d, status: "resolved" } : d)));
    triggerNotification("Case resolved: Escrow payload released to runner David O. ledger.");
  };

  // HANDLER: Receipt confirmation / QR Scanner completion
  const handleCompleteDelivery = () => {
    let trackingId = activeTrackingErrandId;
    if (!trackingId) {
      // fallback to first active delivery
      const activeDelivery = errands.find((e) => e.status === "in_transit");
      if (activeDelivery) trackingId = activeDelivery.id;
    }

    if (trackingId) {
      const activeE = errands.find((e) => e.id === trackingId);
      if (activeE) {
        // Transfer reward from sender locked escrow to runner released earnings
        setEscrowBalance((prev) => Math.max(0, prev - activeE.reward));
        setRunnerEarnings((prev) => prev + activeE.reward);

        // Update errand status
        setErrands((prev) =>
          prev.map((e) => (e.id === trackingId ? { ...e, status: "completed" } : e))
        );
        triggerNotification(`Errand "${activeE.title}" finished! ₦${activeE.reward.toLocaleString()} settlement released!`);
      }
    } else {
      triggerNotification("Delivery confirmed! Wallet settlement payout cleared.");
    }

    setActiveTrackingErrandId(null);
    setCurrentPortal(AppPortal.SENDER);
    setSenderTab("explore");
  };

  return (
    <div className="min-h-screen text-on-surface antialiased bg-[#050B18] relative pb-[100px] md:pb-8 flex flex-col font-sans">
      
      {/* Dynamic Ambient Background Nebulas */}
      <div 
        className="fixed inset-0 z-[-1] pointer-events-none opacity-40 mix-blend-screen"
        style={{
          background: "radial-gradient(circle at 50% 0%, rgba(0, 82, 255, 0.16) 0%, transparent 50%), radial-gradient(circle at 100% 50%, rgba(0, 244, 254, 0.1) 0%, transparent 50%)"
        }}
      ></div>

      {/* Global Header & Switcher */}
      {currentPortal !== AppPortal.LIVE_TRACKING && (
        <Header
          currentPortal={currentPortal}
          onPortalChange={(p) => {
            setCurrentPortal(p);
            triggerNotification(`Relocated to the ${p.replace("_", " ")} perspective.`);
          }}
          trustScore={98}
          onlineState={onlineState}
          onToggleOnline={() => {
            setOnlineState(!onlineState);
            triggerNotification(onlineState ? "Disconnecting runner..." : "Courier connected online!");
          }}
        />
      )}

      {/* Floating Branded Notifications */}
      {notification && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 max-w-sm w-[90%] bg-surface-container/95 backdrop-blur-md px-5 py-3 rounded-xl border border-[#00f4fe]/30 font-sans shadow-[0_10px_30px_rgba(0,180,255,0.25)] text-xs text-on-surface flex items-center gap-2.5 transform translate-y-0 transition-transform animate-bounce">
          <span className="material-symbols-outlined text-secondary-container animate-pulse">verified_user</span>
          <p className="flex-1 font-semibold">{notification}</p>
        </div>
      )}

      {/* MAIN LAYOUT GATEWAYS */}
      <main className={`flex-1 px-4 pt-24 pb-8 max-w-[1440px] mx-auto w-full flex flex-col justify-stretch ${
        currentPortal === AppPortal.LIVE_TRACKING ? "p-0" : ""
      }`}>
        
        {currentPortal === AppPortal.SENDER && (
          <SenderHome
            errands={errands}
            activeTab={senderTab}
            onTabChange={(t) => setSenderTab(t)}
            onPostErrand={handlePostErrand}
            walletBalance={walletBalance}
            escrowBalance={escrowBalance}
            onAddFunds={handleAddFunds}
            onWithdrawFunds={handleWithdrawFunds}
          />
        )}

        {currentPortal === AppPortal.RUNNER && (
          <RunnerBoard
            errands={errands}
            onlineState={onlineState}
            onAcceptErrand={handleAcceptErrand}
            onToggleOnline={() => {
              setOnlineState(!onlineState);
              triggerNotification(onlineState ? "Runner is offline." : "Runner connected online!");
            }}
            earnings={runnerEarnings}
          />
        )}

        {currentPortal === AppPortal.ADMIN && (
          <AdminConsole
            errandsCount={errands.length}
            activeRunnersCount={onlineState ? 845 : 844}
            escrowVolume={escrowBalance}
            commissionEarned={runnerEarnings * 0.15 + 210000}
            alerts={alerts}
            onDismissAlert={handleDismissAlert}
            onInvestigateAlert={handleInvestigateAlert}
            verifications={verifications}
            onApproveVerification={handleApproveVerification}
            disputes={disputes}
            onResolveDispute={handleResolveDispute}
          />
        )}

        {currentPortal === AppPortal.LIVE_TRACKING && (
          <LiveTracking
            onBackToSender={() => {
              setCurrentPortal(AppPortal.SENDER);
              setSenderTab("explore");
            }}
            onCompleteDelivery={handleCompleteDelivery}
            runnerName="David O."
            runnerVehicle="Black Honda GL • KJA-123-XY"
            runnerRating={4.9}
          />
        )}

      </main>

      {/* BOTTOM NAVIGATION TABS PANEL (Mobile Only, shown on explore view portals) */}
      {currentPortal === AppPortal.SENDER && (
        <BottomNav
          activeTab={senderTab}
          onTabChange={(t) => setSenderTab(t)}
        />
      )}

      {currentPortal === AppPortal.RUNNER && (
        <BottomNav
          activeTab="explore"
          onTabChange={() => setCurrentPortal(AppPortal.SENDER)}
        />
      )}

    </div>
  );
}

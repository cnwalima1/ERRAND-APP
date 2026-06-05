import { useState } from "react";
import { Errand, FraudAlert, Dispute, VerificationRequest } from "../types";

interface AdminConsoleProps {
  errandsCount: number;
  activeRunnersCount: number;
  escrowVolume: number;
  commissionEarned: number;
  alerts: FraudAlert[];
  onDismissAlert: (id: string) => void;
  onInvestigateAlert: (id: string) => void;
  verifications: VerificationRequest[];
  onApproveVerification: (id: string) => void;
  disputes: Dispute[];
  onResolveDispute: (id: string) => void;
}

export default function AdminConsole({
  errandsCount,
  activeRunnersCount,
  escrowVolume,
  commissionEarned,
  alerts,
  onDismissAlert,
  onInvestigateAlert,
  verifications,
  onApproveVerification,
  disputes,
  onResolveDispute
}: AdminConsoleProps) {
  const [revenueFilter, setRevenueFilter] = useState("This Week");

  // Filter out resolved or dismissed elements
  const activeAlerts = alerts.filter((a) => a.status !== "dismissed");
  const activeDisputes = disputes.filter((d) => d.status !== "resolved");

  return (
    <div className="w-full flex-1 flex flex-col gap-6">
      
      {/* Top Header details inside view */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-surface-container/30 px-6 py-4 rounded-2xl border border-white/5">
        <div>
          <h2 className="font-sans font-extrabold text-xl md:text-2xl text-on-surface">
            Command Center
          </h2>
          <p className="text-xs text-on-surface-variant mt-0.5">
            System-wide automated risk control, dispute ledger, and fintech metrics.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative bg-[#19202D] rounded-full px-4 py-1.5 border border-outline-variant flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#4edea3] animate-pulse"></span>
            <span className="font-mono text-xs text-on-surface-variant uppercase font-semibold">
              System Status: Optimal
            </span>
          </div>
        </div>
      </section>

      {/* Grid: 4 Bento Stat Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1 */}
        <div className="glass-card rounded-xl p-5 relative overflow-hidden group border border-white/5">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">
              Total Errands Today
            </h3>
            <span className="material-symbols-outlined text-primary text-xl">speed</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-3s font-sans font-extrabold text-on-surface leading-none">1,402</span>
            <span className="font-mono text-[11px] text-[#4edea3] flex items-center mb-0.5 font-bold">
              <span className="material-symbols-outlined text-xs">arrow_upward</span> 
              12%
            </span>
          </div>
          {/* Simulated mini SVG line chart */}
          <div className="h-8 mt-3">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 30">
              <path
                d="M0,25 L10,18 L20,22 L30,8 L40,14 L50,4 L60,10 L70,2 L80,6 L90,18 L100,8"
                fill="none"
                stroke="#b7c4ff"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                className="opacity-60"
              />
            </svg>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="glass-card rounded-xl p-5 relative overflow-hidden group border border-white/5 shadow-lg glow-active">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary-container/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">
              Active Runners
            </h3>
            <span className="material-symbols-outlined text-secondary-container text-xl select-none">directions_run</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-3s font-sans font-extrabold text-[#00f4fe] leading-none">
              {activeRunnersCount}
            </span>
            <span className="font-mono text-[11px] text-[#4edea3] flex items-center mb-0.5 font-bold animate-pulse">
              <span className="material-symbols-outlined text-xs">arrow_upward</span> 
              5%
            </span>
          </div>
          <div className="text-[10px] text-on-surface-variant mt-4 font-mono">
            Active tracking nodes online
          </div>
        </div>

        {/* Metric 3 */}
        <div className="glass-card rounded-xl p-5 relative overflow-hidden group border border-white/5">
          <div className="absolute inset-0 bg-gradient-to-br from-[#4edea3]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">
              Escrow Volume
            </h3>
            <span className="material-symbols-outlined text-[#4edea3] text-xl">account_balance</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-2xl sm:text-3s font-sans font-extrabold text-on-surface leading-none">
              ₦{(escrowVolume / 1000000).toFixed(1)}M
            </span>
          </div>
          <div className="text-[10px] text-on-surface-variant mt-4 font-mono">
            Locked transactions in vault
          </div>
        </div>

        {/* Metric 4 */}
        <div className="glass-card rounded-xl p-5 relative overflow-hidden group border border-white/5">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0052ff]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">
              Commission Earned
            </h3>
            <span className="material-symbols-outlined text-primary text-xl">payments</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-3s font-sans font-extrabold text-[#63f7ff] leading-none">
              ₦{commissionEarned.toLocaleString()}
            </span>
            <span className="font-mono text-[11px] text-[#4edea3] flex items-center mb-0.5 font-bold">
              <span className="material-symbols-outlined text-xs">arrow_upward</span> 
              8%
            </span>
          </div>
          <div className="text-[10px] text-on-surface-variant mt-4 font-mono">
            Platform operations gain
          </div>
        </div>

      </section>

      {/* Grid: Columns of Alerts/Pending verifications vs Resolution Center */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Fraud & Verifications */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          
          {/* Fraud Alerts Monitor */}
          <div className="glass-card rounded-2xl p-5 flex flex-col h-[380px] border border-white/5 shadow-md">
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/10">
              <h3 className="font-sans font-bold text-base text-error flex items-center gap-1.5 font-bold">
                <span className="material-symbols-outlined text-xl">warning</span> 
                Fraud Alerts ({activeAlerts.length})
              </h3>
              <span className="bg-error-container/30 text-error px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider">
                Critical
              </span>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1 hide-scrollbar">
              {activeAlerts.length > 0 ? (
                activeAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-3.5 bg-surface-container rounded-xl border transition-all ${
                      alert.status === "investigating"
                        ? "border-[#00f4fe]/30"
                        : alert.critical
                        ? "border-error/20 hover:border-error/50"
                        : "border-outline-variant hover:border-primary/50"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1 text-xs">
                      <span className="font-bold text-on-surface">{alert.type}</span>
                      <span className="font-mono text-[10px] text-on-surface-variant font-medium">
                        {alert.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant mb-3 font-sans">
                      {alert.description} ({alert.status === "investigating" ? "Investigating..." : "Unresolved"})
                    </p>
                    <div className="flex gap-2">
                      {alert.status !== "investigating" && (
                        <button
                          onClick={() => onInvestigateAlert(alert.id)}
                          className="px-3 py-1 bg-error/10 text-error rounded-lg font-mono text-[10px] font-bold border border-error/20 hover:bg-error/20 active:scale-95 transition-all"
                        >
                          Investigate
                        </button>
                      )}
                      <button
                        onClick={() => onDismissAlert(alert.id)}
                        className="px-3 py-1 bg-surface-variant text-on-surface-variant rounded-lg font-mono text-[10px] font-semibold hover:text-white active:scale-95 transition-all"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <span className="material-symbols-outlined text-3xl text-[#4edea3] mb-2">check_circle</span>
                  <p className="text-xs text-on-surface font-semibold">All clear!</p>
                  <p className="text-[10px] text-on-surface-variant max-w-[200px] mt-1">No pending active threats or geolocation spoof requests currently registered.</p>
                </div>
              )}
            </div>
          </div>

          {/* Verification Requests Ledger */}
          <div className="glass-card rounded-2xl p-5 flex flex-col h-[280px] border border-white/5 shadow-md">
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/10">
              <h3 className="font-sans font-bold text-base text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-xl font-bold">how_to_reg</span> 
                Verifications ({verifications.length})
              </h3>
              <span className="bg-surface-variant text-on-surface-variant px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold">
                Pending Approval
              </span>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1 hide-scrollbar">
              {verifications.length > 0 ? (
                verifications.map((verify) => (
                  <div
                    key={verify.id}
                    className="flex items-center justify-between p-3 bg-surface-container rounded-xl border border-white/5 hover:bg-surface-container-high transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary-container/20 flex items-center justify-center text-primary font-mono text-xs font-extrabold">
                        ID
                      </div>
                      <div>
                        <p className="font-sans text-xs font-bold text-on-surface leading-tight">
                          {verify.name}
                        </p>
                        <p className="font-mono text-[10px] text-on-surface-variant">
                          {verify.documentType}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => onApproveVerification(verify.id)}
                      className="px-3 py-1 bg-[#4edea3]/20 hover:bg-[#4edea3]/30 text-[#4edea3] border border-[#4edea3]/30 rounded-lg text-xs font-semibold active:scale-95 transition-transform"
                    >
                      Approve
                    </button>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <span className="material-symbols-outlined text-3xl text-on-surface-variant mb-2">assignment_ind</span>
                  <p className="text-xs text-on-surface-variant font-medium">Verify queue is empty.</p>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Right Column: Dispute Resolving & Chart */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Active Disputes Center */}
          <div className="glass-card rounded-2xl p-5 flex flex-col h-[380px] border border-white/5 shadow-md">
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/10">
              <h3 className="font-sans font-bold text-base text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#ffda03] text-xl">gavel</span> 
                {activeDisputes.length > 0 
                  ? `Active Dispute: #${activeDisputes[0].id}`
                  : "No Active Disputes"
                }
              </h3>
              {activeDisputes.length > 0 && (
                <button
                  onClick={() => onResolveDispute(activeDisputes[0].id)}
                  className="bg-primary-container text-white px-4 py-1.5 rounded-lg text-xs font-semibold glow-primary shadow-md active:scale-95 transition-all text-glow"
                >
                  Resolve Case
                </button>
              )}
            </div>

            {activeDisputes.length > 0 ? (
              <div className="flex-1 flex flex-col sm:flex-row gap-4 overflow-hidden">
                {/* Chat block */}
                <div className="flex-1 flex flex-col bg-surface-container rounded-xl border border-white/5 overflow-hidden">
                  <div className="p-2 bg-surface-variant text-center font-mono text-[9px] uppercase tracking-wider text-on-surface-variant font-bold border-b border-white/5">
                    Communication Log
                  </div>
                  <div className="flex-1 p-3 overflow-y-auto space-y-3 flex flex-col text-xs">
                    {activeDisputes[0].messages.map((m) => (
                      <div
                        key={m.id}
                        className={`max-w-[85%] p-3 rounded-xl flex flex-col ${
                          m.sender === "client"
                            ? "self-start bg-surface-bright rounded-tl-none border border-white/5"
                            : "self-end bg-primary-container/20 border border-primary/20 text-on-primary-container rounded-tr-none"
                        }`}
                      >
                        <p className={`font-mono text-[9px] font-bold mb-1 uppercase tracking-wide ${
                          m.sender === "client" ? "text-primary" : "text-secondary-fixed"
                        }`}>
                          {m.sender === "client" ? "Bolu (Client)" : "David O. (Runner)"}
                        </p>
                        <p className="font-sans">{m.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Evidence Photo Block */}
                <div className="w-full sm:w-1/3 flex flex-col gap-2">
                  <div className="flex-1 bg-surface-container rounded-xl border border-white/5 overflow-hidden relative group shadow-inner">
                    <img
                      src={activeDisputes[0].evidenceUrl}
                      alt="Delivery Proof"
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-2 bg-[#050B18]/80 backdrop-blur-md border-t border-white/10 text-center">
                      <p className="font-mono text-[10px] uppercase font-bold text-on-surface tracking-wide">
                        Runner Proof
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center">
                <span className="material-symbols-outlined text-4xl text-[#4edea3] mb-3">gavel</span>
                <p className="text-on-surface font-semibold text-sm">Dispute ledger fully resolved!</p>
                <p className="text-xs text-on-surface-variant max-w-xs mt-1">
                  Nice work. The escrow allocations and runner commissions are flowing normally with zero locked claims.
                </p>
              </div>
            )}
          </div>

          {/* Revenue Chart Section */}
          <div className="glass-card rounded-2xl p-5 flex flex-col h-[280px] border border-white/5 shadow-md">
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/10">
              <h3 className="font-sans font-bold text-base text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-xl">show_chart</span> 
                Revenue Growth
              </h3>

              <select
                value={revenueFilter}
                onChange={(e) => setRevenueFilter(e.target.value)}
                className="bg-surface-container border border-outline-variant text-on-surface text-xs rounded-lg py-1 px-3 focus:ring-1 focus:ring-primary outline-none"
              >
                <option value="This Week">This Week</option>
                <option value="This Month">This Month</option>
              </select>
            </div>

            <div className="flex-1 relative w-full flex items-end justify-between px-3 pb-6 pt-3 overflow-hidden">
              {/* Simulated Filled Area Chart using SVG path */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="adminChartGrad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#0052ff" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#0052ff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Chart Path Area */}
                <path
                  d="M0,100 L0,78 C15,72 35,85 55,42 C75,18 85,28 100,12 L100,100 Z"
                  fill="url(#adminChartGrad)"
                />
                {/* Line Path */}
                <path
                  d="M0,78 C15,72 35,85 55,42 C75,18 85,28 100,12"
                  fill="none"
                  stroke="#00f4fe"
                  strokeWidth="2.5"
                  vectorEffect="non-scaling-stroke"
                  className="glow-accent"
                />
                {/* Pulse dot accents */}
                <circle cx="55" cy="42" r="2.5" fill="#00f4fe" className="animate-pulse" />
                <circle cx="100" cy="12" r="2.5" fill="#00f4fe" className="animate-pulse" />
              </svg>

              {/* X-Axis labels */}
              <span className="absolute bottom-1 left-[10%] font-mono text-[9px] uppercase tracking-wider text-on-surface-variant font-bold">Mon</span>
              <span className="absolute bottom-1 left-[35%] font-mono text-[9px] uppercase tracking-wider text-on-surface-variant font-bold">Wed</span>
              <span className="absolute bottom-1 left-[60%] font-mono text-[9px] uppercase tracking-wider text-on-surface-variant font-bold">Fri</span>
              <span className="absolute bottom-1 left-[88%] font-mono text-[9px] uppercase tracking-wider text-on-surface-variant font-bold">Sun</span>
            </div>
          </div>

        </div>

      </section>

    </div>
  );
}

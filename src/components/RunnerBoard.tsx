import { useState, useMemo } from "react";
import { Errand } from "../types";

interface RunnerBoardProps {
  errands: Errand[];
  onlineState: boolean;
  onAcceptErrand: (id: string) => void;
  onToggleOnline: () => void;
  earnings: number;
}

export default function RunnerBoard({
  errands,
  onlineState,
  onAcceptErrand,
  onToggleOnline,
  earnings
}: RunnerBoardProps) {
  const [filter, setFilter] = useState<"all" | "distance" | "reward" | "urgency" | "category">("all");

  const sortedAndFilteredErrands = useMemo(() => {
    // Only show available errands on the job board
    const available = errands.filter((e) => e.status === "available");
    if (filter === "distance") {
      return [...available].sort((a, b) => a.distance - b.distance);
    }
    if (filter === "reward") {
      return [...available].sort((a, b) => b.reward - a.reward);
    }
    if (filter === "urgency") {
      return [...available].sort((a, b) => (b.urgency === "urgent" ? 1 : 0) - (a.urgency === "urgent" ? 1 : 0));
    }
    if (filter === "category") {
      return [...available].sort((a, b) => a.category.localeCompare(b.category));
    }
    return available;
  }, [errands, filter]);

  return (
    <div className="w-full flex-1 flex flex-col gap-6">
      
      {/* Top Banner: Today's Earnings and Online State */}
      <section className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 bg-gradient-to-r from-surface-container-low to-background p-1 rounded-2xl">
        {/* Earnings Card */}
        <div className="glass-card rounded-xl p-4 flex-1 sm:max-w-xs flex items-center justify-between border-l-4 border-l-primary-container">
          <div>
            <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest">
              Today's Earnings
            </p>
            <p className="font-sans font-extrabold text-2xl md:text-3xl text-secondary-fixed mt-1">
              ₦{earnings.toLocaleString()}
            </p>
          </div>
          <div className="bg-primary-container/20 p-2.5 rounded-xl text-primary-container">
            <span className="material-symbols-outlined text-3xl">account_balance_wallet</span>
          </div>
        </div>

        {/* Dynamic Online status indicator */}
        <div className="glass-panel rounded-xl py-3 px-5 flex items-center justify-between sm:justify-start gap-4">
          <span className="text-sm font-semibold uppercase tracking-wider text-on-surface">
            Go Online
          </span>

          <button
            onClick={onToggleOnline}
            className={`relative inline-flex h-8 w-16 items-center rounded-full transition-all duration-300 outline-none ${
              onlineState ? "bg-primary-container" : "bg-surface-variant border border-outline-variant"
            }`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-[#00f4fe] shadow-[0_0_10px_#00f4fe] transition duration-300 flex items-center justify-center ${
                onlineState ? "translate-x-9" : "translate-x-1"
              }`}
            >
              <span className="material-symbols-outlined text-xs text-on-primary font-bold">
                {onlineState ? "check" : "close"}
              </span>
            </span>
          </button>
        </div>
      </section>

      {/* Board Header & Filter pills */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-sans font-semibold text-xl text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-2xl">local_shipping</span>
            Available Errands
          </h2>
          <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
            {sortedAndFilteredErrands.length} Nearby
          </span>
        </div>

        {/* Filter Scrollbar */}
        <div className="flex overflow-x-auto hide-scrollbar gap-2 pb-2">
          <button
            onClick={() => setFilter(filter === "distance" ? "all" : "distance")}
            className={`whitespace-nowrap flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all border ${
              filter === "distance"
                ? "bg-secondary-container/20 text-secondary-fixed border-secondary-fixed shadow-[0_0_12px_rgba(0,244,254,0.25)]"
                : "bg-surface-container-high text-on-surface-variant border-outline-variant hover:text-white"
            }`}
          >
            <span className="material-symbols-outlined text-base">location_on</span>
            Distance
          </button>

          <button
            onClick={() => setFilter(filter === "reward" ? "all" : "reward")}
            className={`whitespace-nowrap flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all border ${
              filter === "reward"
                ? "bg-secondary-container/20 text-secondary-fixed border-secondary-fixed shadow-[0_0_12px_rgba(0,244,254,0.25)]"
                : "bg-surface-container-high text-on-surface-variant border-outline-variant hover:text-white"
            }`}
          >
            <span className="material-symbols-outlined text-base">payments</span>
            Reward
          </button>

          <button
            onClick={() => setFilter(filter === "urgency" ? "all" : "urgency")}
            className={`whitespace-nowrap flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all border ${
              filter === "urgency"
                ? "bg-secondary-container/20 text-secondary-fixed border-secondary-fixed shadow-[0_0_12px_rgba(0,244,254,0.25)]"
                : "bg-surface-container-high text-on-surface-variant border-outline-variant hover:text-white"
            }`}
          >
            <span className="material-symbols-outlined text-base">bolt</span>
            Urgency
          </button>

          <button
            onClick={() => setFilter(filter === "category" ? "all" : "category")}
            className={`whitespace-nowrap flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all border ${
              filter === "category"
                ? "bg-secondary-container/20 text-secondary-fixed border-secondary-fixed shadow-[0_0_12px_rgba(0,244,254,0.25)]"
                : "bg-surface-container-high text-on-surface-variant border-outline-variant hover:text-white"
            }`}
          >
            <span className="material-symbols-outlined text-base">category</span>
            Category
          </button>
        </div>
      </section>

      {/* Grid of Errands */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {onlineState ? (
          sortedAndFilteredErrands.length > 0 ? (
            sortedAndFilteredErrands.map((errand) => {
              const isUrgent = errand.urgency === "urgent";
              return (
                <article
                  key={errand.id}
                  className={`glass-card rounded-2xl p-5 relative overflow-hidden group hover:border-[#00f4fe]/50 hover:shadow-[0_0_15px_rgba(0,244,254,0.1)] transition-all duration-300 flex flex-col justify-between gap-4 border border-white/5 ${
                    isUrgent ? "md:col-span-2 lg:col-span-2 glow-active" : ""
                  }`}
                >
                  {/* Decorative background grid map watermark */}
                  <div
                    className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
                    style={{
                      backgroundImage: "radial-gradient(#63f7ff 1px, transparent 1px)",
                      backgroundSize: "20px 20px"
                    }}
                  ></div>

                  {/* Header: Badge on left, payment amount on right */}
                  <div className="relative z-10 flex justify-between items-start">
                    {isUrgent ? (
                      <div className="flex items-center gap-1.5 bg-error-container/30 border border-error/40 px-3 py-1 rounded-full">
                        <span className="material-symbols-outlined text-error text-[15px] animate-pulse">
                          emergency
                        </span>
                        <span className="font-mono text-[9px] font-bold text-error uppercase tracking-wider">
                          Urgent Drop-off
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 bg-surface-bright/50 border border-outline-variant px-3 py-1 rounded-full">
                        <span className="material-symbols-outlined text-on-surface-variant text-[15px]">
                          {errand.category === "food" ? "restaurant" : "inventory_2"}
                        </span>
                        <span className="font-mono text-[9px] font-semibold text-on-surface-variant uppercase tracking-wider">
                          {errand.category === "food" ? "Food" : "Package"}
                        </span>
                      </div>
                    )}
                    <span className="font-sans font-extrabold text-xl text-[#63f7ff] tracking-tight text-glow">
                      ₦{errand.reward.toLocaleString()}
                    </span>
                  </div>

                  {/* Body: Title and schedule info */}
                  <div className="relative z-10">
                    <h3 className="font-sans font-bold text-base text-on-surface group-hover:text-primary transition-colors mb-1 line-clamp-1">
                      {errand.title}
                    </h3>
                    <p className="font-mono text-xs text-on-surface-variant flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm text-outline">schedule</span>
                      {errand.timeLeft || "Flexible"}
                    </p>
                  </div>

                  {/* Footer: Distance on left, interactive accept button on right */}
                  <div className="relative z-10 flex items-end justify-between mt-2 pt-4 border-t border-white/10">
                    <div className="flex flex-col">
                      <span className="font-mono text-[9px] text-outline uppercase tracking-wider">
                        Distance
                      </span>
                      <span className="text-xs text-on-surface font-bold flex items-center gap-1 mt-0.5">
                        <span className="material-symbols-outlined text-primary text-sm">route</span>
                        {errand.distance}km
                      </span>
                    </div>

                    {isUrgent ? (
                      <button
                        onClick={() => onAcceptErrand(errand.id)}
                        className="bg-primary-container text-white text-xs font-semibold px-5 py-2.5 rounded-lg border-t border-white/20 shadow-lg glow-active hover:bg-inverse-primary transform active:scale-95 transition-all flex items-center gap-1.5"
                      >
                        Accept
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => onAcceptErrand(errand.id)}
                        className="bg-surface-variant border border-secondary-fixed/40 text-secondary-fixed w-10 h-10 rounded-lg flex items-center justify-center hover:bg-surface-bright active:scale-95 transition-all shadow-md group-hover:bg-primary-container group-hover:text-white group-hover:border-primary"
                      >
                        <span className="material-symbols-outlined text-xl font-bold">add</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })
          ) : (
            <div className="col-span-full py-16 flex flex-col items-center justify-center text-center glass-card rounded-2xl p-6 border border-white/5">
              <span className="material-symbols-outlined text-4xl text-on-surface-variant animate-bounce mb-3">
                search_off
              </span>
              <p className="text-on-surface font-semibold text-sm">No available errands left!</p>
              <p className="text-xs text-on-surface-variant max-w-xs mt-1">
                Go to the "Sender Client" tab and post a new errand. It will dynamically show up here in real time!
              </p>
            </div>
          )
        ) : (
          <div className="col-span-full py-12 flex flex-col items-center justify-center text-center glass-card rounded-2xl p-6 border border-white/5">
            <span className="material-symbols-outlined text-5xl text-[#ffda03] animate-pulse mb-3">
              wifi_off
            </span>
            <p className="text-on-surface font-bold text-base">You are currently OFFLINE</p>
            <p className="text-xs text-on-surface-variant max-w-xs mt-2">
              Toggle the "Go Online" switch at the top to connect to the SwiftErrand cloud registry and start accepting local errands.
            </p>
            <button
              onClick={onToggleOnline}
              className="mt-4 px-6 py-2.5 bg-primary-container text-white text-xs font-semibold rounded-lg glow-active shadow-md active:scale-95 transition-transform"
            >
              Connect Now
            </button>
          </div>
        )}
      </section>

    </div>
  );
}

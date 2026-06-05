import React, { useState } from "react";
import { Errand, AppPortal } from "../types";
// @ts-ignore
import brandLogo from "../assets/images/swifterrand_logo_1780685068282.png";

interface SenderHomeProps {
  errands: Errand[];
  activeTab: string;
  onTabChange: (tab: string) => void;
  onPostErrand: (title: string, reward: number, category: string, urgency: "urgent" | "normal") => void;
  walletBalance: number;
  escrowBalance: number;
  onAddFunds: (amount: number) => void;
  onWithdrawFunds: (amount: number) => void;
}

export default function SenderHome({
  errands,
  activeTab,
  onTabChange,
  onPostErrand,
  walletBalance,
  escrowBalance,
  onAddFunds,
  onWithdrawFunds
}: SenderHomeProps) {
  // New Errand input states
  const [postTitle, setPostTitle] = useState("");
  const [postReward, setPostReward] = useState("1500");
  const [postCategory, setPostCategory] = useState("food");
  const [postUrgency, setPostUrgency] = useState<"urgent" | "normal">("normal");

  // Wallet payment modal state
  const [fundingAmount, setFundingAmount] = useState("5000");
  const [fundingOption, setFundingOption] = useState<"card" | "bank" | "opay" | "monnify" | null>(null);
  const [withdrawalAmount, setWithdrawalAmount] = useState("10000");
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);

  // Active Ops are errands related to sender
  const activeOps = errands.filter((e) => e.status === "in_transit" || e.status === "awaiting_runner");

  const categories = [
    { id: "food", label: "Food", icon: "lunch_dining" },
    { id: "docs", label: "Docs", icon: "file_copy" },
    { id: "laundry", label: "Laundry", icon: "local_laundry_service" },
    { id: "groceries", label: "Groceries", icon: "shopping_cart" },
    { id: "pharmacy", label: "Pharmacy", icon: "medication" },
    { id: "market", label: "Market", icon: "storefront" },
    { id: "queue", label: "Queue", icon: "groups" },
    { id: "print", label: "Print", icon: "print" }
  ];

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postTitle.trim()) return;
    onPostErrand(postTitle, Number(postReward), postCategory, postUrgency);
    setPostTitle("");
    onTabChange("explore");
  };

  const handleQuickCategoryClick = (catId: string) => {
    setPostCategory(catId);
    onTabChange("post");
  };

  const executeFunding = () => {
    const amt = Number(fundingAmount);
    if (amt > 0) {
      onAddFunds(amt);
      setFundingOption(null);
    }
  };

  const executeWithdrawal = () => {
    const amt = Number(withdrawalAmount);
    if (amt > 0 && amt <= walletBalance) {
      onWithdrawFunds(amt);
      setShowWithdrawModal(false);
    } else {
      alert("Insufficient funds for withdrawal or invalid amount.");
    }
  };

  // 1. EXPLORE TAB VIEW (Welcome Dashboard)
  if (activeTab === "explore") {
    return (
      <div className="w-full flex flex-col gap-6">
        
        {/* Top welcome row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-[#111418] border border-outline-variant rounded-2xl md:rounded-[2rem] px-6 py-5 shadow-lg gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-[#1a1f29] rounded-2xl flex items-center justify-center p-1.5 border border-outline-variant hidden sm:flex shadow-inner">
              <img 
                src={brandLogo} 
                alt="SwiftErrand Large Icon" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="text-[10px] text-indigo-400 font-bold tracking-widest uppercase mb-1 block">GLOBAL CLIENT LOGISTICS PORTAL</span>
              <h1 className="font-sans font-extrabold text-2xl md:text-3xl text-white tracking-tight leading-tight">
                Good morning, Bolu.
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                Active location: Lagos, Nigeria • Systems online and verified.
              </p>
            </div>
          </div>
          <div className="bg-[#1c212a] border border-emerald-500/30 px-4 py-2 rounded-full flex items-center gap-2 shadow-inner self-stretch sm:self-auto justify-center">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="font-sans text-xs text-slate-200 font-extrabold">98% Trust Score</span>
          </div>
        </div>

        {/* Bento Grid layouts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 w-full">
          
          {/* Main Block (Left/Center core controls) - lg:col-span-8 */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            
            {/* Row 1: Hero Deploy & Radar Maps side-by-side bento */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              
              {/* Deploy Card (Bento gradient hero) */}
              <div className="md:col-span-7 bg-gradient-to-br from-indigo-600 to-violet-750 rounded-3xl md:rounded-[2rem] p-6 flex flex-col justify-between text-white shadow-xl shadow-indigo-950/20 min-h-[240px]">
                <div>
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-4 p-1 shadow-inner">
                    <img 
                      src={brandLogo} 
                      alt="Brand Logo Icon" 
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h3 className="text-xl md:text-2xl font-extrabold leading-tight tracking-tight text-white mb-2">
                    Need something delivered?
                  </h3>
                  <p className="text-indigo-100/80 text-xs leading-relaxed max-w-[95%]">
                    Establish instant, fully encrypted smart-contracts with pre-vetted carriers. Payments are locked securely in Escrow.
                  </p>
                </div>
                <button
                  onClick={() => onTabChange("post")}
                  className="mt-6 w-full bg-white hover:bg-slate-50 text-indigo-700 font-bold py-3 px-6 rounded-xl text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow-md cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm font-black">add_circle</span>
                  Deploy Active Errand
                </button>
              </div>

              {/* Radar Tracking Map Card */}
              <div className="md:col-span-5 bg-[#111418] border border-outline-variant rounded-3xl md:rounded-[2rem] p-5 flex flex-col justify-between min-h-[240px] relative overflow-hidden shadow-lg">
                {/* Background radar effects */}
                <div className="absolute inset-0 z-0 opacity-40 pointer-events-none" style={{
                  backgroundImage: "radial-gradient(circle at 50% 50%, rgba(79, 70, 229, 0.15) 0%, transparent 70%), linear-gradient(#1e293b 0.5px, transparent 0.5px), linear-gradient(90deg, #1e293b 0.5px, transparent 0.5px)",
                  backgroundSize: "100% 100%, 15px 15px, 15px 15px"
                }}></div>

                <div className="absolute inset-0 z-0 pointer-events-none">
                  <div className="absolute top-1/3 left-1/3 w-3 h-3 bg-indigo-400 rounded-full glow-active">
                    <div className="absolute -inset-2 bg-indigo-400 rounded-full animate-ping opacity-50"></div>
                  </div>
                  <div className="absolute top-2/3 right-1/4 w-2 h-2 bg-indigo-500 rounded-full"></div>
                  <div className="absolute bottom-1/4 left-1/2 w-2 h-2 bg-violet-400 rounded-full"></div>
                </div>

                <div className="relative z-10">
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest font-mono">Operations Radar</p>
                  <h4 className="text-white font-bold text-sm tracking-tight mt-1 leading-tight">Live Telemetry</h4>
                </div>

                <div className="relative z-10 mt-auto flex flex-col gap-1.5">
                  <span className="inline-flex items-center gap-1.5 bg-indigo-950/70 border border-indigo-500/20 px-3 py-1.5 rounded-full text-[10px] font-extrabold text-[#acb2f9] w-fit">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    14 CARRIERS ROUTING
                  </span>
                  <p className="text-[10px] text-slate-500 font-sans tracking-wide">Lagos network active • Average delay 4.2 mins</p>
                </div>
              </div>

            </div>

            {/* Row 2: Deploy By Category */}
            <div className="bg-[#111418] border border-outline-variant rounded-3xl md:rounded-[2rem] p-6 flex flex-col gap-4 shadow-lg">
              <div className="flex justify-between items-center">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Deploy By Category</p>
                <span className="text-[10px] text-indigo-400 font-mono font-bold uppercase tracking-widest">Pre-structured payloads</span>
              </div>
              <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleQuickCategoryClick(cat.id)}
                    className="flex flex-col items-center gap-2 group active:scale-95 transition-transform cursor-pointer outline-none"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[#1c212a] border border-outline-variant flex items-center justify-center text-slate-400 group-hover:text-white group-hover:bg-indigo-600 group-hover:border-indigo-500/40 group-hover:shadow-[0_0_12px_rgba(79,70,229,0.25)] transition-all">
                      <span className="material-symbols-outlined text-xl group-hover:scale-110 transition-transform">
                        {cat.icon}
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold text-slate-400 group-hover:text-white transition-colors">
                      {cat.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Row 3: Active Ops List */}
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center px-1">
                <span className="font-sans font-bold text-xs uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
                  Operational Pipelines ({activeOps.length})
                </span>
                {activeOps.length > 0 && (
                  <button
                    onClick={() => onTabChange("activity")}
                    className="text-xs text-indigo-400 font-bold hover:underline font-sans cursor-pointer outline-none"
                  >
                    View All Active Logs
                  </button>
                )}
              </div>

              {activeOps.length > 0 ? (
                <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-1">
                  {activeOps.map((op) => (
                    <div
                      key={op.id}
                      onClick={() => onTabChange("activity")}
                      className="min-w-[260px] max-w-[300px] bg-[#111418] border border-outline-variant hover:border-slate-700/80 rounded-2xl p-4 flex-shrink-0 relative overflow-hidden cursor-pointer transition-all shadow-md hover:scale-[1.01] flex flex-col gap-3.5"
                    >
                      <div className="flex items-start justify-between">
                        <div className="w-9 h-9 rounded-xl bg-[#1c212a] flex items-center justify-center text-indigo-400 border border-outline-variant">
                          <span className="material-symbols-outlined text-base">
                            {op.category === "food" ? "restaurant" : "description"}
                          </span>
                        </div>
                        <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 px-2 py-0.5 rounded font-mono text-[9px] uppercase tracking-wider font-extrabold">
                          {op.status === "in_transit" ? "In Transit" : "Awaiting assignee"}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-sans font-extrabold text-sm text-white mb-0.5 truncate">
                          {op.title}
                        </h4>
                        <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500 mt-1">
                          <span className="material-symbols-outlined text-[13px]">schedule</span>
                          <span>ETA: {op.timeLeft || "Routing courier"}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center bg-[#111418] border border-outline-variant rounded-3xl md:rounded-[2rem] shadow-lg">
                  <span className="material-symbols-outlined text-slate-600 text-3xl">smart_toy</span>
                  <p className="text-slate-400 text-xs font-semibold mt-2">Zero active operational telemetry pipelines found.</p>
                  <p className="text-[10px] text-slate-500 mt-1">Ready to sync live coordinates when an errand launches.</p>
                </div>
              )}
            </div>

          </div>

          {/* Sidebar Block (Right statistics & financial panel) - lg:col-span-4 */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            
            {/* Wallet Core Ledger */}
            <div className="bg-[#111418] border-2 border-indigo-500/20 rounded-3xl md:rounded-[2rem] p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full blur-[60px] opacity-10 pointer-events-none"></div>
              
              <div>
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1 font-mono">Local Ledger Vault</p>
                <span className="text-xs text-slate-400 font-semibold">Available Wallet Pouch</span>
                <div className="text-3xl font-mono font-black text-white tracking-tighter leading-none mt-2 mb-6">
                  ₦{walletBalance.toLocaleString()}
                  <span className="text-xs font-medium text-slate-500">.00</span>
                </div>
              </div>

              <div className="flex gap-2.5 mt-auto">
                <button
                  onClick={() => onTabChange("wallet")}
                  className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-colors outline-none"
                >
                  <span className="material-symbols-outlined text-sm">add</span>
                  Fund Pouch
                </button>
                <button
                  onClick={() => onTabChange("wallet")}
                  className="flex-1 py-3 bg-slate-900 border border-outline-variant text-[#acb2f9] font-bold text-xs rounded-xl flex items-center justify-center gap-1 cursor-pointer hover:bg-slate-800 transition-colors outline-none"
                >
                  <span className="material-symbols-outlined text-sm">arrow_upward</span>
                  Withdraw
                </button>
              </div>
            </div>

            {/* Escrow Status Smart Contract Indicator */}
            <div className="bg-[#111418] border border-outline-variant rounded-3xl md:rounded-[2rem] p-6 flex flex-col justify-between gap-5 relative overflow-hidden shadow-lg">
              <div>
                <div className="flex justify-between items-center mb-5">
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest font-mono">Escrow AI System</p>
                  <div className="py-1 px-3 bg-emerald-950/80 border border-emerald-500/30 rounded-full flex items-center gap-1.5 text-[10px] text-[#acf9db] font-mono leading-none font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                    SECURED
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center text-center py-4 bg-slate-950/50 rounded-2xl border border-outline-variant mb-4">
                  <span className="text-slate-500 text-[9px] font-bold uppercase tracking-widest font-mono">locked payload values</span>
                  <span className="text-3xl font-mono font-black text-emerald-400 tracking-tighter mt-1">₦{escrowBalance.toLocaleString()}</span>
                  <p className="text-[9px] text-slate-400 font-semibold mt-1">Released only on client QR trigger</p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex justify-between text-xs border-b border-outline-variant pb-2">
                  <span className="text-slate-400 font-medium">Locked Payloads</span>
                  <span className="text-white font-bold font-mono">{activeOps.length} Active contracts</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-medium">Guaranteed Settlement</span>
                  <span className="text-emerald-400 font-bold">100% Cryptographic</span>
                </div>
              </div>
            </div>

            {/* Shield security info */}
            <div className="bg-[#111418] border border-outline-variant rounded-3xl md:rounded-[2rem] p-5 flex items-center gap-4 shadow-lg">
              <div className="w-10 h-10 bg-indigo-950 rounded-xl flex items-center justify-center border border-indigo-500/20 text-indigo-400">
                <span className="material-symbols-outlined text-lg">shield</span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-white text-xs font-bold uppercase tracking-widest">Bank-Grade SSL</h4>
                <p className="text-[10px] text-slate-500 mt-0.5 truncate">Fully redundant escrow tunnels active</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    );
  }

  // 2. TRANSACTION WALLET TAB VIEW
  if (activeTab === "wallet") {
    return (
      <div className="w-full flex-1 flex flex-col gap-6">
        
        {/* Total Balance Card */}
        <section className="bg-gradient-to-br from-indigo-600 to-violet-750 text-white rounded-[2rem] p-8 relative overflow-hidden shadow-2xl shadow-indigo-950/30">
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
              backgroundSize: "10px 10px"
            }}
          ></div>
          
          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="text-[10px] font-mono text-indigo-200 uppercase tracking-widest mb-1.5 block">
              TOTAL SECURED LEDGER BALANCE
            </span>
            
            <div className="font-sans font-black text-4xl md:text-5xl text-white tracking-tighter leading-none mb-6">
              ₦{(walletBalance + escrowBalance).toLocaleString()}
              <span className="text-lg font-medium text-indigo-200">.00</span>
            </div>

            <div className="flex justify-center gap-3 w-full max-w-md flex-wrap">
              <button
                onClick={() => setFundingOption("card")}
                className="flex-1 min-w-[140px] bg-white text-indigo-700 py-3.5 px-6 rounded-xl text-xs font-bold shadow-md hover:bg-slate-50 active:scale-95 transition-all flex items-center justify-center gap-1.5 outline-none cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm font-bold">add</span> 
                Fund Pouch
              </button>
              <button
                onClick={() => setShowWithdrawModal(true)}
                className="flex-1 min-w-[140px] bg-indigo-900/30 border border-white/20 text-white py-3.5 px-6 rounded-xl text-xs font-bold hover:bg-indigo-900/40 active:scale-95 transition-all flex items-center justify-center gap-1.5 outline-none cursor-pointer animate-none"
              >
                <span className="material-symbols-outlined text-sm font-bold">arrow_upward</span> 
                Withdraw Funds
              </button>
            </div>
          </div>
        </section>

        {/* Bento columns for wallet items */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          {/* Recent Ledger History (col-span-7) */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <span className="font-sans font-bold text-xs uppercase tracking-widest text-slate-500 text-left px-1 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
              Ledger Transaction Logs
            </span>

            <div className="bg-[#111418] border border-outline-variant rounded-3xl md:rounded-[2rem] overflow-hidden shadow-lg">
              <div className="p-5 flex items-center justify-between border-b border-outline-variant hover:bg-[#1a1f29]/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-950/50 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <span className="material-symbols-outlined text-lg">arrow_downward</span>
                  </div>
                  <div>
                    <h4 className="font-sans text-xs font-extrabold text-white">Direct Wallet Funding</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">Today, 10:42 AM • Monnify</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs font-black text-emerald-400">+₦50,000</p>
                  <p className="font-mono text-[9px] text-emerald-400">Success</p>
                </div>
              </div>

              <div className="p-5 flex items-center justify-between border-b border-outline-variant hover:bg-[#1a1f29]/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1c212a] border border-outline-variant flex items-center justify-center text-indigo-400">
                    <span className="material-symbols-outlined text-lg">task_alt</span>
                  </div>
                  <div>
                    <h4 className="font-sans text-xs font-extrabold text-white">Errand Settlement Released</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">Yesterday, 14:20 PM • Escrow API</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs font-black text-slate-400">-₦8,500</p>
                  <p className="font-mono text-[9px] text-[#acb2f9]">Cleared</p>
                </div>
              </div>

              <div className="p-5 flex items-center justify-between hover:bg-[#1a1f29]/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1c212a] border border-outline-variant flex items-center justify-center text-slate-400">
                    <span className="material-symbols-outlined text-lg">arrow_upward</span>
                  </div>
                  <div>
                    <h4 className="font-sans text-xs font-extrabold text-white">Settlement Outward Bank Payout</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">Oct 12, 09:15 AM • GTBank</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs font-black text-slate-400">-₦20,000</p>
                  <p className="font-mono text-[9px] text-slate-500 font-semibold uppercase">COMPLETED</p>
                </div>
              </div>
            </div>
          </div>

          {/* Escrow Breakdowns (col-span-5) */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="flex justify-between items-center px-1">
              <span className="font-sans font-bold text-xs uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                Active Escrow Holdbacks
              </span>
              <span className="text-[10px] font-mono text-emerald-400 font-extrabold uppercase">Locked: ₦{escrowBalance.toLocaleString()}</span>
            </div>

            <div className="flex flex-col gap-3">
              <div className="bg-[#111418] border border-outline-variant rounded-2xl p-4 flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#1c212a] border border-outline-variant flex items-center justify-center text-emerald-400">
                    <span className="material-symbols-outlined text-sm">lock</span>
                  </div>
                  <div>
                    <h4 className="font-sans text-xs font-extrabold text-white">Grocery Package Hold</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">Awaiting active QR confirmation</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs font-black text-white">₦10,000</p>
                  <span className="text-[9px] font-semibold text-emerald-400 font-mono tracking-wider uppercase">IN ESCROW</span>
                </div>
              </div>

              <div className="bg-[#111418] border border-outline-variant rounded-2xl p-4 flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#1c212a] border border-outline-variant flex items-center justify-center text-emerald-400">
                    <span className="material-symbols-outlined text-sm">lock</span>
                  </div>
                  <div>
                    <h4 className="font-sans text-xs font-extrabold text-white">Legal Document Drop</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">En route with verified runner</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs font-black text-white">₦5,000</p>
                  <span className="text-[9px] font-semibold text-emerald-400 font-mono tracking-wider uppercase">IN ESCROW</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Step-by-Step Payment Gateway integrations */}
        <section className="flex flex-col gap-2 mt-2">
          <span className="font-sans font-bold text-xs uppercase tracking-widest text-slate-500 text-left px-1">
            Choose Billing / Funding Network
          </span>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <button
              onClick={() => setFundingOption("bank")}
              className="bg-[#111418] hover:bg-[#1a1f29] border border-outline-variant p-5 rounded-2xl flex flex-col items-center justify-center gap-2.5 transition-all active:scale-95 shadow-md cursor-pointer outline-none"
            >
              <span className="material-symbols-outlined text-[#acb2f9] text-2xl">account_balance</span>
              <span className="text-xs font-bold text-slate-300">Bank Transfer</span>
            </button>
            <button
              onClick={() => setFundingOption("card")}
              className="bg-[#111418] hover:bg-[#1a1f29] border border-outline-variant p-5 rounded-2xl flex flex-col items-center justify-center gap-2.5 transition-all active:scale-95 shadow-md cursor-pointer outline-none"
            >
              <span className="material-symbols-outlined text-indigo-400 text-2xl">credit_card</span>
              <span className="text-xs font-bold text-slate-300">Card Payment</span>
            </button>
            <button
              onClick={() => setFundingOption("opay")}
              className="bg-[#111418] hover:bg-[#1a1f29] border border-outline-variant p-5 rounded-2xl flex flex-col items-center justify-center gap-2.5 transition-all active:scale-95 shadow-md cursor-pointer outline-none"
            >
              <span className="material-symbols-outlined text-[#02ccac] text-2xl">account_balance_wallet</span>
              <span className="text-xs font-bold text-slate-300">OPay Pouch</span>
            </button>
            <button
              onClick={() => setFundingOption("monnify")}
              className="bg-[#111418] hover:bg-[#1a1f29] border border-outline-variant p-5 rounded-2xl flex flex-col items-center justify-center gap-2.5 transition-all active:scale-95 shadow-md cursor-pointer outline-none"
            >
              <span className="material-symbols-outlined text-[#ff7315] text-2xl">payments</span>
              <span className="text-xs font-bold text-slate-300">Monnify Transfer</span>
            </button>
          </div>
        </section>

        {/* Security badges */}
        <section className="flex flex-col sm:flex-row gap-3 justify-center mt-4 opacity-60">
          <div className="flex items-center gap-1.5 justify-center">
            <span className="material-symbols-outlined text-slate-500 text-sm">verified_user</span>
            <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500 font-bold">Bank-grade transaction encryption</span>
          </div>
          <div className="hidden sm:block text-slate-600">•</div>
          <div className="flex items-center gap-1.5 justify-center">
            <span className="material-symbols-outlined text-indigo-400 text-sm font-bold">smart_toy</span>
            <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500 font-bold">Guaranteed by smart contract escrow</span>
          </div>
        </section>

        {/* MOCK FUNDING MODAL */}
        {fundingOption && (
          <div className="fixed inset-0 z-50 bg-[#08090a]/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-[#111418] border border-outline-variant max-w-sm w-full p-6 rounded-3xl flex flex-col gap-4 shadow-2xl relative">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping"></div>
                  <h3 className="font-sans font-bold text-white text-sm uppercase tracking-wide">
                    Deposit via {fundingOption.toUpperCase()}
                  </h3>
                </div>
                <button
                  onClick={() => setFundingOption(null)}
                  className="w-8 h-8 rounded-full bg-[#1c212a] border border-outline-variant flex items-center justify-center text-slate-400 hover:text-white cursor-pointer outline-none"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold">
                  Enter Amount in Naira (₦)
                </label>
                <div className="relative mt-2 flex items-center">
                  <span className="absolute left-4 font-mono text-slate-400 font-bold">₦</span>
                  <input
                    type="number"
                    value={fundingAmount}
                    onChange={(e) => setFundingAmount(e.target.value)}
                    className="w-full bg-slate-950 text-white border border-outline-variant rounded-xl pl-8 pr-4 py-3 font-mono text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>

              <div className="mt-2 flex gap-3">
                <button
                  onClick={() => setFundingOption(null)}
                  className="flex-1 py-3 rounded-xl bg-slate-900 border border-outline-variant font-bold text-xs text-slate-400 hover:text-white cursor-pointer outline-none"
                >
                  Cancel
                </button>
                <button
                  onClick={executeFunding}
                  className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs cursor-pointer outline-none shadow-lg shadow-indigo-600/10"
                >
                  Fund Account
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MOCK WITHDRAWAL MODAL */}
        {showWithdrawModal && (
          <div className="fixed inset-0 z-50 bg-[#08090a]/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-[#111418] border border-outline-variant max-w-sm w-full p-6 rounded-3xl flex flex-col gap-4 shadow-2xl relative">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-indigo-500"></div>
                  <h3 className="font-sans font-bold text-white text-sm uppercase tracking-wide">Outward Settlement Payout</h3>
                </div>
                <button
                  onClick={() => setShowWithdrawModal(false)}
                  className="w-8 h-8 rounded-full bg-[#1c212a] border border-outline-variant flex items-center justify-center text-slate-400 hover:text-white cursor-pointer outline-none"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold">
                  Amount in Naira (₦)
                </label>
                <div className="relative mt-2 flex items-center">
                  <span className="absolute left-4 font-mono text-slate-400 font-bold">₦</span>
                  <input
                    type="number"
                    value={withdrawalAmount}
                    onChange={(e) => setWithdrawalAmount(e.target.value)}
                    className="w-full bg-slate-950 text-white border border-outline-variant rounded-xl pl-8 pr-4 py-3 font-mono text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
                <span className="text-[10px] text-slate-500 font-semibold mt-1.5 block">
                  Available balance to withdraw: ₦{walletBalance.toLocaleString()}
                </span>
              </div>

              <div className="mt-2 flex gap-3">
                <button
                  onClick={() => setShowWithdrawModal(false)}
                  className="flex-1 py-3 rounded-xl bg-slate-900 border border-outline-variant font-bold text-xs text-slate-400 hover:text-white cursor-pointer outline-none"
                >
                  Cancel
                </button>
                <button
                  onClick={executeWithdrawal}
                  className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs cursor-pointer outline-none shadow-lg shadow-indigo-600/10"
                >
                  Request Payout
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    );
  }

  // 3. POST TAB VIEW
  if (activeTab === "post") {
    return (
      <div className="w-full max-w-2xl mx-auto flex flex-col gap-6">
        
        <section className="bg-[#111418] border border-outline-variant rounded-2xl px-6 py-5 shadow-lg">
          <span className="text-[10px] font-mono text-indigo-400 font-bold tracking-widest uppercase mb-1 block">DEPLOYMENT SPECS</span>
          <h2 className="font-sans font-extrabold text-2xl text-white tracking-tight leading-tight">
            Publish New Errand
          </h2>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Configure task requirements, fund the reward payload securely in Escrow AI, and commission instant pre-verified Nigeria-wide runners.
          </p>
        </section>

        <form onSubmit={handlePostSubmit} className="bg-[#111418] border border-outline-variant rounded-3xl md:rounded-[2rem] p-6 md:p-8 flex flex-col gap-5 shadow-xl">
          <div>
            <label className="text-[10px] font-mono uppercase tracking-widest text-[#acb2f9] font-extrabold block mb-2">
              Runner Telepathic Instructions (Task outline)
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Purchase 2 boxes of chicken wings from Mama Cass..."
              value={postTitle}
              onChange={(e) => setPostTitle(e.target.value)}
              className="w-full bg-slate-950 text-white border border-outline-variant rounded-xl px-4 py-3.5 text-xs focus:outline-none focus:border-indigo-500 placeholder-slate-600 transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-extrabold block mb-2">
                Settlement Reward (₦)
              </label>
              <input
                type="number"
                required
                min="500"
                value={postReward}
                onChange={(e) => setPostReward(e.target.value)}
                className="w-full bg-slate-950 text-white border border-outline-variant rounded-xl px-4 py-3 text-xs font-mono focus:outline-none focus:border-indigo-500 transition-colors animate-none"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-extrabold block mb-2">
                Category
              </label>
              <select
                value={postCategory}
                onChange={(e) => setPostCategory(e.target.value)}
                className="w-full bg-slate-950 text-white border border-outline-variant rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
              >
                <option value="food">Food Delivery</option>
                <option value="docs">Documents Pickup</option>
                <option value="laundry">Laundry Collection</option>
                <option value="groceries">Groceries / Market</option>
                <option value="pharmacy">Pharmacy</option>
                <option value="queue">Queue Standing</option>
                <option value="print">Copy & Print</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-extrabold block mb-2">
                Urgency Tier
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPostUrgency("normal")}
                  className={`flex-1 py-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer outline-none ${
                    postUrgency === "normal"
                      ? "bg-indigo-600/10 text-indigo-400 border-indigo-500/30"
                      : "bg-slate-950 text-slate-500 border-outline-variant"
                  }`}
                >
                  Standard
                </button>
                <button
                  type="button"
                  onClick={() => setPostUrgency("urgent")}
                  className={`flex-1 py-3 rounded-xl text-xs font-bold border transition-all cursor-pointer outline-none ${
                    postUrgency === "urgent"
                      ? "bg-red-500/10 text-red-400 border-red-500/30 animate-[pulse_1.5s_infinite]"
                      : "bg-slate-950 text-slate-500 border-outline-variant"
                  }`}
                >
                  Urgent
                </button>
              </div>
            </div>
          </div>

          <div className="mt-2 p-4 rounded-xl bg-slate-950/85 border border-outline-variant text-[11px] flex items-start gap-3 text-slate-400 leading-relaxed">
            <span className="material-symbols-outlined text-indigo-400 text-lg flex-shrink-0">verified_user</span>
            <p>
              By proceeding, the reward amount of <strong className="text-white font-mono">₦{Number(postReward).toLocaleString()}</strong> will be locked securely in active <strong className="text-emerald-400 font-extrabold">Escrow</strong>. This guarantees payout to the courier immediately upon receipt scan verification.
            </p>
          </div>

          <button
            type="submit"
            className="mt-4 w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-sans text-xs font-extrabold uppercase tracking-widest rounded-xl transition-all hover:brightness-110 active:scale-[0.99] flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/15 cursor-pointer outline-none"
          >
            <span className="material-symbols-outlined text-sm font-bold">add_circle</span>
            Lock Escrow & Deploy Carrier
          </button>
        </form>
      </div>
    );
  }

  // Fallbacks
  return (
    <div className="py-12 text-center text-slate-500 text-sm font-semibold">
      Coming Soon: Additional modules, stats, and profile preferences.
    </div>
  );
}

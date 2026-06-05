import React, { useState, useRef, useEffect } from "react";
import { Message } from "../types";

interface LiveTrackingProps {
  onBackToSender: () => void;
  onCompleteDelivery: () => void;
  runnerName: string;
  runnerVehicle: string;
  runnerRating: number;
}

export default function LiveTracking({
  onBackToSender,
  onCompleteDelivery,
  runnerName = "David O.",
  runnerVehicle = "Black Honda GL • KJA-123-XY",
  runnerRating = 4.9
}: LiveTrackingProps) {
  const [isSheetOpen, setIsSheetOpen] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m-tr-1",
      sender: "runner",
      text: "I'm at the gate, security is asking for a code.",
      timestamp: "10:41 AM"
    },
    {
      id: "m-tr-2",
      sender: "client",
      text: "Okay, coming out now. Code is 4452.",
      timestamp: "10:42 AM"
    }
  ]);
  const [inputText, setInputText] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to latest chats
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg: Message = {
      id: `m-tr-${Date.now()}`,
      sender: "client",
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText("");

    // Simulate auto couriers response
    setTimeout(() => {
      const runnerReplies = [
        "Understood, standing by the green pillars.",
        "Got it, matching package now.",
        "Almost there, scanning receipt document.",
        "Perfect, thanks Bolu."
      ];
      const randomReply = runnerReplies[Math.floor(Math.random() * runnerReplies.length)];
      
      const replyMsg: Message = {
        id: `m-tr-rep-${Date.now()}`,
        sender: "runner",
        text: randomReply,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };
      setMessages((prev) => [...prev, replyMsg]);
    }, 1500);
  };

  return (
    <div className="absolute inset-0 z-10 w-full h-full bg-[#050B18] overflow-hidden flex flex-col justify-between selection:bg-primary-container selection:text-on-primary-container">
      
      {/* MAP ENGINE BACKGROUND */}
      <div className="absolute inset-0 z-0 bg-[#050b18] overflow-hidden">
        {/* Grayscale satellite city overlay */}
        <div 
          className="absolute inset-0 opacity-40 mix-blend-screen pointer-events-none"
          style={{
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDvG0NPmH3z9JIML-4EBPoekap-nkYjYuQfURX0XFSTqTlACqMEt3W2V-207u0cht5fKGip5I4e36Dg5SCZPQeYeC2tHeqU0csttwlDUJvOIZV4U9dJAlX9rYfrhr9zbrAQhP0Btw-7Yvn-MAKIF_jeomZsMGJfyFv8ElKfbnJc8z8bd7UWr9XuGLxTU3P3lZbloCU6O84mMlVRFMNONWyMTNGAk1hs7UdDxEkIZexSxoFsoTPXaZFvvAveSdReuL7nmTqrdHr5ODs')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "grayscale(100%) contrast(1.4) brightness(0.65)"
          }}
        ></div>

        {/* Dynamic Vector Route Elements overlay */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" preserveAspectRatio="none" viewBox="0 0 100 100">
          <defs>
            {/* Shimmer linear gradient */}
            <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0052ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#00f4fe" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Active Path Route Polylines */}
          <path
            d="M 30,70 Q 45,55 52,44 T 70,30"
            fill="none"
            stroke="url(#routeGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            className="opacity-80"
          />

          {/* Sender Destination Node indicator */}
          <circle cx="70" cy="30" r="4" fill="#00f4fe" className="animate-pulse" />
          <circle cx="70" cy="30" r="1.5" fill="#ffffff" />

          {/* Runner Bike coordinate location tracker */}
          <g transform="translate(51, 46)">
            <circle cx="0" cy="0" r="8" fill="rgba(0, 82, 255, 0.4)" className="animate-ping" />
            <circle cx="0" cy="0" r="5" fill="#0052ff" />
            <circle cx="0" cy="0" r="2" fill="#ffffff" />
          </g>
        </svg>
      </div>

      {/* TOP NAVIGATION HEADER (SOS / REPORT) */}
      <header className="fixed top-20 left-0 right-0 z-30 flex justify-between items-center px-4 py-3 pointer-events-none">
        <button
          onClick={onBackToSender}
          className="pointer-events-auto h-11 w-11 flex items-center justify-center rounded-full bg-[#19202D]/90 hover:bg-[#232A38] text-white transition-all border border-white/10 shadow-lg active:scale-95"
        >
          <span className="material-symbols-outlined font-bold text-xl">arrow_back</span>
        </button>

        <div className="pointer-events-auto flex gap-2">
          <button className="h-10 px-4 flex items-center gap-1.5 rounded-full bg-error-container/20 text-error border border-error/30 hover:bg-error-container/40 transition-colors shadow-lg active:scale-95 text-xs font-semibold">
            <span className="material-symbols-outlined text-base">warning</span>
            Report
          </button>
          
          <button className="h-10 px-4 bg-error text-on-error font-extrabold hover:opacity-90 transition-opacity border border-error/30 rounded-full text-xs flex items-center gap-1 shadow-[0_0_15px_rgba(255,180,171,0.45)] active:scale-95">
            SOS
          </button>
        </div>
      </header>

      {/* HUD: runner arrival timing cards */}
      <div className="relative z-20 w-full max-w-[500px] mx-auto px-4 mt-36 pointer-events-auto">
        <div className="glass-panel rounded-2xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.55)] border border-white/10">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="font-sans font-bold text-lg text-primary text-glow leading-tight">
                Runner is 4 mins away
              </h2>
              <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider mt-0.5 font-bold">
                Arriving at 10:45 AM • 1.2 km
              </p>
            </div>
            <div className="h-10 w-10 rounded-full bg-primary-container/20 flex items-center justify-center border border-primary/30">
              <span className="material-symbols-outlined text-primary text-lg">location_on</span>
            </div>
          </div>

          {/* Progress bar with glowing cyan milestones */}
          <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden relative">
            <div className="h-full bg-secondary-container w-[75%] rounded-full shadow-[0_0_10px_rgba(0,244,254,0.85)] relative">
              <div className="absolute top-0 left-0 bottom-0 w-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-[shimmer_2.5s_infinite]"></div>
            </div>
          </div>

          <div className="flex justify-between mt-1.5 font-mono text-[10px] tracking-wide text-outline-variant font-bold uppercase">
            <span>Picked up</span>
            <span className="text-secondary-fixed">Almost there</span>
          </div>
        </div>
      </div>

      {/* BOTTOM CHAT DRAWER & CTA LIST */}
      <div className={`relative z-20 w-full max-w-[500px] mx-auto mt-auto flex flex-col justify-end transition-all duration-300 ${
        isSheetOpen ? "h-[440px]" : "h-[160px]"
      }`}>
        <div className="glass-panel rounded-t-3xl pt-2 px-4 pb-4 flex flex-col gap-4 shadow-[0_-15px_40px_rgba(0,0,0,0.5)] border-t border-white/20 h-full overflow-hidden">
          
          {/* Sheet drag/expand toggle handle */}
          <button
            onClick={() => setIsSheetOpen(!isSheetOpen)}
            className="w-full h-8 flex items-center justify-center cursor-pointer outline-none group"
          >
            <div className="w-12 h-1.5 bg-outline-variant group-hover:bg-primary-fixed-dim rounded-full transition-colors"></div>
          </button>

          {/* Courier Overview metadata */}
          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#232a38]/50 border border-white/5 shadow-sm">
            <div className="relative">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmFoQ3dmw82lCJjxBbVQ_FPn6CFBRKyQ3xCVSTZSwwerXSuzk0NkLaA7BXxHXygiF3gufkeyPnmYU9LqIOvp6eZzNc_tIivuw0yE66AhJ8fg58HvM9A3KsJRwnSkvzlWpShewM1_ZxmuF68nE7zj5YWBa0ed7JkPe21OXW1ATsbwhwhd2c1CQmE843LbnjJNXS2S9Zp7rkx4tt7Qg4QJyHaolk1t_8AoHNVbt3JZB5dwvfx50KpR0P06kRFlGFiFUwh44equxkPus"
                alt="Courier avatar"
                className="h-11 w-11 rounded-full object-cover border border-outline-variant"
              />
              <div className="absolute -bottom-1 -right-1.5 bg-tertiary text-on-tertiary text-[9px] font-extrabold px-1.5 py-0.5 rounded-full flex items-center gap-0.5 border border-background shadow-md">
                <span className="material-symbols-outlined text-[10px] material-symbols-fill text-on-tertiary">star</span>
                {runnerRating}
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="font-sans font-extrabold text-sm text-on-surface leading-tight truncate">
                {runnerName}
              </h3>
              <p className="font-sans text-xs text-on-surface-variant truncate">
                {runnerVehicle}
              </p>
            </div>

            <a
              href="tel:+234800000000"
              className="h-9 w-9 rounded-full bg-surface-bright/85 hover:bg-surface-container-highest transition-colors border border-white/10 flex items-center justify-center outline-none"
            >
              <span className="material-symbols-outlined text-primary text-lg">call</span>
            </a>
          </div>

          {/* Chat scrolling segment (only shown when sheet expanded) */}
          {isSheetOpen ? (
            <div className="flex-1 flex flex-col gap-3 overflow-hidden">
              <div className="flex-1 overflow-y-auto space-y-3 pr-1 hide-scrollbar">
                {messages.map((m) => {
                  const isRunner = m.sender === "runner";
                  return (
                    <div
                      key={m.id}
                      className={`flex gap-2 max-w-[85%] ${
                        isRunner ? "self-start" : "self-end flex-row-reverse"
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-[9px] font-extrabold mt-1 shadow-md ${
                        isRunner ? "bg-surface-container-high text-on-surface-variant" : "bg-primary-container text-white"
                      }`}>
                        {isRunner ? "D" : "B"}
                      </div>
                      <div className={`p-3 rounded-2xl ${
                        isRunner 
                          ? "bg-surface-container rounded-tl-none border border-white/5" 
                          : "bg-primary/20 rounded-tr-none border border-primary/30"
                      }`}>
                        <p className="text-xs text-on-surface font-sans">{m.text}</p>
                        <div className="flex items-center justify-between gap-2 mt-1">
                          <span className="text-[9px] text-outline font-mono block">
                            {m.timestamp}
                          </span>
                          {!isRunner && (
                            <span className="material-symbols-outlined text-xs text-[#00f4fe]">done_all</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div ref={chatEndRef} />
              </div>

              {/* Chat Text Input field */}
              <form onSubmit={handleSendMessage} className="relative flex items-center mt-1">
                <input
                  type="text"
                  placeholder="Type a message to runner..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-full py-2.5 pl-4 pr-12 text-xs text-on-surface focus:outline-none focus:border-secondary-container focus:ring-1 focus:ring-secondary-container transition-all"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 w-10 h-10 flex items-center justify-center rounded-full text-primary hover:bg-surface-container-high transition-colors"
                >
                  <span className="material-symbols-outlined text-[#00f4fe] font-bold">send</span>
                </button>
              </form>
            </div>
          ) : null}

          {/* Settlement Call-to-Action to complete flow and verify delivery */}
          <button
            onClick={onCompleteDelivery}
            className="w-full py-3 bg-primary-container text-on-primary-container font-sans font-bold text-sm tracking-wide rounded-full flex items-center justify-center gap-1.5 shadow-[inset_0_2px_4px_rgba(255,255,255,0.2),0_4px_15px_rgba(0,82,255,0.4)] hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">qr_code_scanner</span>
            Ready to Receive
          </button>

        </div>
      </div>

    </div>
  );
}

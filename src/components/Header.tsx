import { AppPortal } from "../types";
// @ts-ignore
import brandLogo from "../assets/images/swifterrand_logo_1780685068282.png";

interface HeaderProps {
  currentPortal: AppPortal;
  onPortalChange: (portal: AppPortal) => void;
  trustScore: number;
  onlineState: boolean;
  onToggleOnline?: () => void;
}

export default function Header({
  currentPortal,
  onPortalChange,
  trustScore,
  onlineState,
  onToggleOnline
}: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#08090a]/80 backdrop-blur-xl border-b border-outline-variant shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
        
        {/* Left Side: Brand Logo and trust/online badge */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
          <div className="flex items-center gap-3">
            <img 
              src={brandLogo} 
              alt="SwiftErrand Brand Logo" 
              className="h-10 w-auto object-contain max-w-[140px]" 
              referrerPolicy="no-referrer"
            />
            <div className="hidden xs:block border-l border-outline-variant h-8 pl-3 flex flex-col justify-center">
              <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest leading-none">
                TRUSTED ESCROW
              </p>
              <p className="text-[8px] text-[#4edea3] font-bold uppercase tracking-wider leading-none mt-1 font-mono">
                NETWORKS LIVE
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick Portal Switch Badge */}
            {currentPortal === AppPortal.SENDER && (
              <div className="bg-surface-variant border border-outline px-3.5 py-1.5 rounded-full flex items-center gap-1.5 text-xs shadow-inner">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                <span className="text-emerald-400 font-bold">{trustScore}% Trust Score</span>
              </div>
            )}
            
            {currentPortal === AppPortal.RUNNER && (
              <button
                onClick={onToggleOnline} 
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all outline-none ${
                  onlineState 
                    ? "bg-slate-900 border border-emerald-500/30 text-emerald-400" 
                    : "bg-surface-variant text-slate-400 border border-outline-variant"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${onlineState ? "bg-emerald-500 animate-pulse" : "bg-slate-500"}`}></span>
                {onlineState ? "ACTIVE" : "OFFLINE"}
              </button>
            )}
          </div>
        </div>

        {/* Middle Perspective switcher: Glass button panel */}
        <nav className="flex items-center bg-[#111418] border border-outline-variant rounded-full p-1 max-w-full overflow-x-auto hide-scrollbar shadow-inner">
          <button
            onClick={() => onPortalChange(AppPortal.SENDER)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              currentPortal === AppPortal.SENDER
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <span className="material-symbols-outlined text-sm">send_to_mobile</span>
            Sender Client
          </button>
          
          <button
            onClick={() => onPortalChange(AppPortal.RUNNER)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              currentPortal === AppPortal.RUNNER
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <span className="material-symbols-outlined text-sm">directions_run</span>
            Runner Board
          </button>
          
          <button
            onClick={() => onPortalChange(AppPortal.LIVE_TRACKING)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap relative ${
              currentPortal === AppPortal.LIVE_TRACKING
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <span className="material-symbols-outlined text-sm">distance</span>
            GPS Routing
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
            </span>
          </button>

          <button
            onClick={() => onPortalChange(AppPortal.ADMIN)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              currentPortal === AppPortal.ADMIN
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <span className="material-symbols-outlined text-sm">admin_panel_settings</span>
            Security Console
          </button>
        </nav>

        {/* Right Side: Notifications or Quick Info */}
        <div className="hidden sm:flex items-center gap-4">
          <button className="relative w-10 h-10 rounded-xl bg-[#111418] border border-outline-variant flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200 hover:scale-105">
            <span className="material-symbols-outlined text-xl">notifications</span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full"></span>
          </button>

          <div className="flex items-center gap-2.5 bg-[#111418]/60 px-3 py-1.5 rounded-xl border border-outline-variant">
            <div className="text-right">
              <p className="text-xs font-bold leading-none text-white">Bolu O.</p>
              <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-1">Lagos • Client</p>
            </div>
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGkZi-HjAJh4ehgBZSmAl_s76hzISxHY8iOqVzLSnXLuV2KdYT9G38d8-acoJnpvV3WlNevsMMkpXs1HLIoUyQYsJUt84xG15bxF2DdXgvnAsYPm0ZkhDpVW6mPSctTzGB2Z1nyodSOSXlg0L-2fiS9ZMv4gOJodiVx2RWB26-dWkAQHmzds6kqB275jlGMpVuhSDaYdmsk7mH_BmlMfyTmivazAHf2DrFxCTPue4JQiaMClHzHW7Lj7j-FOasigvMO7LVYUCZ30Q" 
              alt="User profile" 
              className="w-8 h-8 rounded-lg border border-slate-700 object-cover"
            />
          </div>
        </div>

      </div>
    </header>
  );
}

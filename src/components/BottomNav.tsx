interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  postCount?: number;
  fraudAlertsCount?: number;
}

export default function BottomNav({ activeTab, onTabChange, postCount = 0 }: BottomNavProps) {
  const tabs = [
    { id: "explore", label: "Explore", icon: "explore" },
    { id: "activity", label: "Activity", icon: "receipt_long" },
    { id: "post", label: "Post", icon: "add_circle" },
    { id: "wallet", label: "Wallet", icon: "account_balance_wallet" },
    { id: "profile", label: "Profile", icon: "person" }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#19202d]/80 backdrop-blur-2xl border-t border-white/10 md:hidden h-20 px-4 pb-safe flex justify-around items-center shadow-[0_-15px_30px_rgba(0,0,0,0.5)]">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        if (tab.id === "post") {
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="relative flex flex-col items-center justify-center text-secondary-container dark:text-secondary-fixed active:scale-90 transition-all duration-300 ease-out gap-1 -translate-y-2"
            >
              <div className="bg-[#050B18] p-2 rounded-full absolute -top-5 border-t border-white/10 glass-panel shadow-[0_0_15px_rgba(0,244,254,0.35)]">
                <span className="material-symbols-outlined text-[32px] material-symbols-fill text-[#00f4fe]">
                  add_circle
                </span>
              </div>
              <span className="font-sans text-[10px] mt-8 text-secondary-container font-semibold">Post</span>
            </button>
          );
        }

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center justify-center transition-all duration-300 ease-out p-1 w-14 ${
              isActive
                ? "text-[#00f4fe] scale-105 font-semibold"
                : "text-on-surface-variant hover:text-white"
            }`}
          >
            <span
              className={`material-symbols-outlined text-2xl ${
                isActive ? "material-symbols-fill text-secondary-container" : ""
              }`}
            >
              {tab.icon}
            </span>
            <span className="text-[10px] tracking-tight">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export function TabToggle({ tabs, activeTab, onChange }) {
  return (
    <div className="mx-auto mt-8 flex w-fit max-w-full flex-wrap items-center justify-center gap-1.5 rounded-3xl border-2 border-gray-800 bg-gray-800/40 p-2 font-['Inter_Tight'] backdrop-blur-md sm:rounded-full sm:gap-2">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-wider transition-all duration-300 sm:px-6 sm:text-base ${
            activeTab === tab.id
              ? "bg-white text-black shadow-md"
              : "text-gray-400 hover:text-white"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

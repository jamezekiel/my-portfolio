export function TabToggle({ tabs, activeTab, onChange }) {
  return (
    <div className="mx-auto mt-8 flex w-fit gap-2 rounded-full border-2 border-gray-800 bg-gray-800/40 p-2 font-['Bricolage_Grotesque'] backdrop-blur-md">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`cursor-pointer rounded-full px-6 py-2 text-sm font-semibold tracking-wider transition-all duration-300 sm:text-base ${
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

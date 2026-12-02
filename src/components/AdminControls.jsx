import { useState } from "react";

export function AdminControls({ isAdmin, setIsAdmin }) {
  const [showPrompt, setShowPrompt] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [error, setError] = useState(false);

  // Set your secret PIN here
  const ADMIN_PIN = "2026";

  const handleUnlock = (e) => {
    e.preventDefault();
    if (pinInput === ADMIN_PIN) {
      setIsAdmin(true);
      setShowPrompt(false);
      setPinInput("");
      setError(false);
    } else {
      setError(true);
    }
  };

  if (isAdmin) {
    return (
      <button
        type="button"
        onClick={() => setIsAdmin(false)}
        className="cursor-pointer rounded-full border border-red-500/50 bg-red-500/20 px-3.5 py-1.5 text-xs font-semibold text-red-300 transition active:scale-95 hover:bg-red-500 hover:text-white"
      >
        Exit Admin
      </button>
    );
  }

  return (
    <div>
      {!showPrompt ? (
        <button
          type="button"
          onClick={() => setShowPrompt(true)}
          title="Owner Moderation"
          className="cursor-pointer rounded-full border border-gray-800 bg-black/40 px-3 py-1.5 text-xs text-gray-500 transition active:scale-95 hover:border-gray-600 hover:text-gray-300"
        >
          Admin
        </button>
      ) : (
        <form onSubmit={handleUnlock} className="flex items-center gap-1.5">
          <input
            type="password"
            inputMode="numeric"
            pattern="[0-9]*"
            value={pinInput}
            onChange={(e) => {
              setPinInput(e.target.value);
              setError(false);
            }}
            placeholder="PIN"
            autoFocus
            className={`w-20 rounded-xl border bg-black px-2.5 py-1.5 text-sm text-white outline-none ${
              error ? "border-red-500" : "border-gray-700 focus:border-white"
            }`}
          />
          <button
            type="submit"
            className="cursor-pointer rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-black active:scale-95 hover:bg-gray-200"
          >
            Go
          </button>
          <button
            type="button"
            onClick={() => {
              setShowPrompt(false);
              setPinInput("");
              setError(false);
            }}
            aria-label="Cancel"
            className="cursor-pointer px-1.5 py-1 text-sm text-gray-400 hover:text-white"
          >
            ✕
          </button>
        </form>
      )}
    </div>
  );
}

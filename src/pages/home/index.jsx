import { useState } from "react";
import { PomodoroPage } from "../pomodoro";
import { StopwatchPage } from "../stopwatch";
import "./styles.css";

const TABS = [
  { id: "stopwatch", label: "ساعة الإيقاف" },
  { id: "pomodoro", label: "بومودورو" },
];

export function HomePage() {
  const [activeTab, setActiveTab] = useState("stopwatch");

  return (
    <main className="home-main">
      <nav className="home-nav" aria-label="أوضاع المؤقت">
        {TABS.map(({ id, label }) => {
          const isActive = activeTab === id;

          return (
            <button
              key={id}
              type="button"
              data-tab={id}
              aria-pressed={isActive}
              onClick={() => setActiveTab(id)}
              className={`home-tab-btn ${isActive ? "is-active" : ""}`.trim()}
            >
              {label}
            </button>
          );
        })}
      </nav>

      {activeTab === "stopwatch" ? <StopwatchPage /> : <PomodoroPage />}
    </main>
  );
}
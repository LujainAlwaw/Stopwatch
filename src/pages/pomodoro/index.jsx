import { useEffect, useRef, useState } from "react";
import { Button } from "../../component/button";
import { TimeDisplay } from "../../component/timeDisplay";
import "./styles.css";

const FOCUS_MS = 25 * 60 * 1000;
const BREAK_MS = 5 * 60 * 1000;

export function PomodoroPage() {
  const [mode, setMode] = useState("focus");
  const [remainingMs, setRemainingMs] = useState(FOCUS_MS);
  const [isRunning, setIsRunning] = useState(false);
  const [completedSessions, setCompletedSessions] = useState(0);

  const modeRef = useRef("focus");
  const remainingRef = useRef(FOCUS_MS);
  const endTimeRef = useRef(null);

  useEffect(() => {
    if (!isRunning) {
      endTimeRef.current = null;
      return;
    }

    endTimeRef.current = Date.now() + remainingRef.current;

    const intervalId = setInterval(() => {
      const now = Date.now();
      const diff = endTimeRef.current - now;

      if (diff > 0) {
        remainingRef.current = diff;
        setRemainingMs(diff);
        return;
      }

      const currentMode = modeRef.current;
      const nextMode = currentMode === "focus" ? "break" : "focus";
      const nextDuration = nextMode === "focus" ? FOCUS_MS : BREAK_MS;

      if (currentMode === "break") {
        setCompletedSessions((prev) => prev + 1);
      }

      modeRef.current = nextMode;
      remainingRef.current = nextDuration;
      endTimeRef.current = now + nextDuration;

      setMode(nextMode);
      setRemainingMs(nextDuration);
    }, 100);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  function handleReset() {
    const duration = mode === "focus" ? FOCUS_MS : BREAK_MS;
    setIsRunning(false);
    endTimeRef.current = null;
    remainingRef.current = duration;
    setRemainingMs(duration);
  }

  function handleSwitchMode(nextMode) {
    if (nextMode === mode) return;
    const nextDuration = nextMode === "focus" ? FOCUS_MS : BREAK_MS;
    setIsRunning(false);
    endTimeRef.current = null;
    modeRef.current = nextMode;
    remainingRef.current = nextDuration;
    setMode(nextMode);
    setRemainingMs(nextDuration);
  }

  const defaultDuration = mode === "focus" ? FOCUS_MS : BREAK_MS;

  return (
    <section className="timer-page">
      <div className="timer-card">
        <header className="timer-header">
          <div className="pomodoro-mode-switcher">
            <button
              type="button"
              onClick={() => handleSwitchMode("focus")}
              className={`pomodoro-mode-tab ${
                mode === "focus" ? "is-active-focus" : ""
              }`}
            >
              عمل (25 د)
            </button>
            <button
              type="button"
              onClick={() => handleSwitchMode("break")}
              className={`pomodoro-mode-tab ${
                mode === "break" ? "is-active-break" : ""
              }`}
            >
              راحة (5 د)
            </button>
          </div>

          <span className="timer-pill-badge">الجلسات: {completedSessions}</span>
        </header>

        <div className="timer-dial-outer">
          <div className="timer-dial-inner">
            <span
              className={`pomodoro-mode-badge ${
                mode === "focus" ? "is-focus" : "is-break"
              }`}
            >
              {mode === "focus" ? "وقت التركيز" : "وقت الراحة"}
            </span>
            <TimeDisplay timeMs={remainingMs} showCentiseconds={false} />
          </div>
        </div>

        <div className="timer-controls">
          <Button
            variant="start"
            onClick={() => setIsRunning(true)}
            disabled={isRunning || remainingMs <= 0}
          >
            ابدأ
          </Button>
          <Button
            variant="stop"
            onClick={() => setIsRunning(false)}
            disabled={!isRunning}
          >
            إيقاف
          </Button>
          <div className="pomodoro-reset-wrapper">
            <Button
              variant="secondary"
              onClick={handleReset}
              disabled={!isRunning && remainingMs === defaultDuration}
            >
              إعادة ضبط
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
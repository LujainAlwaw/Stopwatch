

import { useEffect, useRef, useState } from "react";
import { Button } from "../../component/button";
import { LapList } from "../../component/lapList";
import { TimeDisplay } from "../../component/timeDisplay";
import "./styles.css";

export function StopwatchPage() {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  const startTimeRef = useRef(null);
  const elapsedRef = useRef(0);

  useEffect(() => {
    if (!isRunning) return;

    startTimeRef.current = Date.now() - elapsedRef.current;
    const intervalId = setInterval(() => {
      const current = Date.now() - startTimeRef.current;
      elapsedRef.current = current;
      setElapsedMs(current);
    }, 50);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  function handleLap() {
    if (!isRunning) return;
    const currentElapsed = elapsedRef.current;

    setLaps((prev) => {
      const prevTime = prev[0]?.time ?? 0;
      return [
        {
          id: prev.length + 1,
          time: currentElapsed,
          lapDurationMs: Math.max(0, currentElapsed - prevTime),
        },
        ...prev,
      ];
    });
  }

  function handleReset() {
    setIsRunning(false);
    setElapsedMs(0);
    setLaps([]);
    elapsedRef.current = 0;
    startTimeRef.current = null;
  }

  const statusText = isRunning
    ? "قيد التشغيل"
    : elapsedMs > 0
      ? "متوقفة"
      : "جاهزة";

  const canReset = !isRunning && (elapsedMs > 0 || laps.length > 0);

  return (
    <section className="timer-page">
      <div className="timer-card">
        <header className="timer-header">
          <span className="stopwatch-mode-pill">ساعة الإيقاف</span>
          <span className="timer-pill-badge">{statusText}</span>
        </header>

        <div className="timer-dial-outer">
          <div className="timer-dial-inner">
            <span className="stopwatch-dial-label">HH : MM : SS</span>
            <TimeDisplay timeMs={elapsedMs} showCentiseconds />
          </div>
        </div>

        <div className="timer-controls">
          <Button
            variant="start"
            onClick={() => setIsRunning(true)}
            disabled={isRunning}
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
          <Button variant="secondary" onClick={handleLap} disabled={!isRunning}>
            لفّة
          </Button>
          <Button
            variant="secondary"
            onClick={handleReset}
            disabled={!canReset}
          >
            إعادة ضبط
          </Button>
        </div>

        <LapList laps={laps} />
      </div>
    </section>
  );
}
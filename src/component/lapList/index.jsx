
import { formatTime } from "../../helpers/formatTime";
import "./styles.css";

export function LapList({ laps = [] }) {
  if (laps.length === 0) {
    return null;
  }

  const hasMultipleLaps = laps.length >= 2;
  const durations = laps.map((lap) => lap.lapDurationMs);
  const fastestDuration = hasMultipleLaps ? Math.min(...durations) : null;
  const slowestDuration = hasMultipleLaps ? Math.max(...durations) : null;

  return (
    <div className="lap-list-container">
      <ul className="laps-list">
        {laps.map((lap) => {
          const isFastest =
            hasMultipleLaps && lap.lapDurationMs === fastestDuration;
          const isSlowest =
            hasMultipleLaps && !isFastest && lap.lapDurationMs === slowestDuration;

          const itemClassName = [
            "lap-list-item",
            isFastest ? "is-fastest" : "",
            isSlowest ? "is-slowest" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <li key={lap.id} className={itemClassName}>
              <div className="lap-list-label-group">
                <span>لفّة {lap.id}</span>
                {isFastest && (
                  <span className="lap-badge lap-badge-fast">أسرع</span>
                )}
                {isSlowest && (
                  <span className="lap-badge lap-badge-slow">أبطأ</span>
                )}
              </div>
              <span>{formatTime(lap.time, true)}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
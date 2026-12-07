

import { formatTime } from "../../helpers/formatTime";
import "./styles.css";

export function TimeDisplay({ timeMs = 0, showCentiseconds = true }) {
  const formatted = formatTime(timeMs, showCentiseconds);
  const [mainPart, centiPart] = formatted.split(".");

  return (
    <div className="time-display-wrapper">
      <span className="time-display-main">{mainPart}</span>
      {showCentiseconds && centiPart !== undefined && (
        <span className="time-display-centiseconds">.{centiPart}</span>
      )}
    </div>
  );
}
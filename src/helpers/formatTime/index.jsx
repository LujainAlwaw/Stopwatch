function padTwoDigits(value) {
    return String(Math.floor(value)).padStart(2, "0");
  }
  
  export function formatTime(ms, showCentiseconds = true) {
    const safeMs = Math.max(0, ms);
  
    const centiseconds = (safeMs % 1000) / 10;
    const totalSeconds = safeMs / 1000;
    const seconds = totalSeconds % 60;
    const totalMinutes = totalSeconds / 60;
    const minutes = totalMinutes % 60;
    const hours = totalMinutes / 60;
  
    const formattedBase = `${padTwoDigits(hours)}:${padTwoDigits(minutes)}:${padTwoDigits(seconds)}`;
  
    if (!showCentiseconds) {
      return formattedBase;
    }
  
    return `${formattedBase}.${padTwoDigits(centiseconds)}`;
  }
import { useState, useRef, useEffect } from "react";

export const useScrollHint = (itemCount, threshold = 6) => {
  const [showScrollHint, setShowScrollHint] = useState(itemCount > threshold);
  const scrollRef = useRef(null);

  const handleScroll = (e) => {
    const bottom =
      e.target.scrollHeight - e.target.scrollTop - e.target.clientHeight < 10;
    if (bottom) setShowScrollHint(false);
    else setShowScrollHint(true);
  };

  return { scrollRef, showScrollHint, handleScroll };
};

export const useClickOutside = (ref, handler) => {
  useEffect(() => {
    const listener = (event) => {
      if (!ref.current || ref.current.contains(event.target)) {
        return;
      }
      handler(event);
    };
    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);
    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, handler]);
};


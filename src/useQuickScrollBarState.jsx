import { useState, useEffect, useLayoutEffect } from "react";

export default function useQuickScrollBarState() {
  const [tickCount, setTickCount] = useState(5);
  //useState
  const [activeIndex, setActiveIndex] = useState(0);
  const step = 200;

  const synchoronizeTickCount = ({ containerHeight }) => {
    setTickCount(Math.ceil(containerHeight / step));
  };

  const synchoronizeActiveIndex = ({ windowScrollY }) => {
    const activeIndex = Math.round(windowScrollY / step);
    setActiveIndex(activeIndex);
  };

  useLayoutEffect(() => {
    const [node] = document.getElementsByClassName("GifWaterfall");
    if (!node) return;
    const observerCallback = ([entry]) => {
      synchoronizeTickCount({ containerHeight: entry.contentRect.height });
    };
    const observer = new ResizeObserver(observerCallback);
    observer.observe(node);
    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    let isThrottled = false;
    const handleOnScroll = () => {
      if (isThrottled) return;

      synchoronizeActiveIndex({ windowScrollY: window.scrollY });

      isThrottled = true;
      setTimeout(() => {
        isThrottled = false;
      }, 100);
    };
    window.addEventListener("scroll", handleOnScroll);

    return () => {
      window.removeEventListener("scroll", handleOnScroll);
    };
  }, []);

  return { tickCount, activeIndex, step };
}

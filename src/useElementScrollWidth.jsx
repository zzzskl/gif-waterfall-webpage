import { useCallback, useState, useRef } from "react";

export default function useElementScrollWidth() {
  const [scrollWidth, setScrollWidth] = useState();

  const currObserver = useRef();
  const refCallback = useCallback((node) => {
    if (node) {
      const handleResize = () => {
        setScrollWidth(node.scrollWidth);
      };
      const resizeObserver = new ResizeObserver(handleResize);
      currObserver.current = resizeObserver;
      resizeObserver.observe(node);
      setScrollWidth(node.scrollWidth);
    } else {
      currObserver.current.disconnect();
    }
  }, []);

  return { scrollWidth, refCallback };
}

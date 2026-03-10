import { useEffect, useState } from "react";

export default function useWindowWidthState() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const synchoronizeState = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", synchoronizeState);
    return () => {
      window.removeEventListener("resize", synchoronizeState);
    };
  },[]);
  return width;
}

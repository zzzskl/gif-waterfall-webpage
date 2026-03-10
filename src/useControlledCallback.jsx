import { useRef } from "react";
export default function useControlledCallback({ callback }) {
  const isEnableRef = useRef();
  const controledCallback = (args) => {
    if (!isEnableRef.current) {
      return;
    }
    callback(args);
  };

  return { isEnableRef, controledCallback };
}

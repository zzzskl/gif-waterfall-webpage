import useDomElem from "./useDomElem";
import useControlledCallback from "./useControlledCallback";
import { useLayoutEffect } from "react";

export default function useDomControlledCallback({
  classname,
  callback,
  eventname,
}) {
  const { isEnableRef, controledCallback } = useControlledCallback({
    callback,
  });
  useLayoutEffect(() => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const targetDomElem = useDomElem({ classname });
    targetDomElem.addEventListener(eventname, controledCallback);

    const cleanDomCallback = () => {
      targetDomElem.removeEventListener(eventname, controledCallback);
    };
    return cleanDomCallback;
  }, [callback, classname, controledCallback, eventname]);

  return { isEnableRef };
}

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function PopComponent({
  children,
  Popup,
  trigConfig,
  signal = [],
}) {
  const [showPopup, setShowPopup] = useState(false);
  const [popupCoordinates, setPopupCoordinates] = useState({ top: 0, left: 0 });
  const modifiedChildrenRef = useRef(null);
  const signalObserverRef = useRef();

  function updatePopupCoordinates() {
    const rect = modifiedChildrenRef.current.getBoundingClientRect();
    setPopupCoordinates({
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
    });
  }
  const actions = {
    open: () => {
      setShowPopup(true);
      updatePopupCoordinates();
    },
    close: () => {
      setShowPopup(false);
      updatePopupCoordinates();
    },
    toggle: () => {
      setShowPopup((x) => !x);
      updatePopupCoordinates();
    },
  };

  const control = {
    open: actions.open,
    close: actions.close,
    toggle: actions.toggle,
  };

  useEffect(() => {
    if (!signal.length || !signalObserverRef.current) return;
    signalObserverRef.current({ signal, control });
  }, [...signal]);

  if (!trigConfig || !Popup) return children;

  const injectProps = {
    ref: modifiedChildrenRef,
  };
  const popupProps = {
    style: {
      position: "absolute",
      top: popupCoordinates.top,
      left: popupCoordinates.left,
      zIndex: 2,
      border: "1px solid black",
      backgroundColor: "rgba(255, 255, 255, 0.9)",
    },
  };

  // eslint-disable-next-line react-hooks/refs
  Object.entries(trigConfig).forEach(([eventName, logicOperation]) => {
    //{===onSignals:,.startsWith(),===onCustom,=== }
    if (eventName === "onSignals") {
      if (typeof logicOperation === "function") {
        signalObserverRef.current = logicOperation;
        return;
      } else if (typeof logicOperation === "string") {
        signalObserverRef.current = actions[logicOperation];
        return;
      }
    }
    if (eventName.startsWith("onPopup")) {
      const event = "on" + eventName.slice(7);
      if (typeof logicOperation === "function") {
        popupProps[event] = (e) => {
          logicOperation({ e, control });
        };
        return;
      } else if (typeof logicOperation === "string") {
        popupProps[event] = actions[logicOperation];
        return;
      }
    }
    const originalHandler = children.props[eventName];
    injectProps[eventName] = (e) => {
      if (originalHandler) originalHandler(e);
      if (typeof logicOperation === "function") logicOperation({ e, control });
      else if (typeof logicOperation === "string") actions[logicOperation]?.();
    };
  });

  const modifiedChildren = React.cloneElement(children, injectProps);

  return (
    <>
      {modifiedChildren}
      {showPopup &&
        createPortal(<div {...popupProps}>{Popup}</div>, document.body)}
    </>
  );
}

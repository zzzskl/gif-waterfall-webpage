import { useEffect, useRef, useState } from "react";

export default function useRegistedFetch() {
  const strategy = "LastPreemptive";
  const runningRef = useRef(new Map());
  const latestTaskIdRef = useRef();

  const registedRunner = ({
    collisionType = "defaultType",
    id,
    task,
    onStart,
  }) => {
    const running = runningRef.current;
    //prepare for task running
    if (collisionType && running.has(collisionType)) {
      const oldController = running.get(collisionType).controller;
      oldController.abort();
    }

    //add controller
    const controller = new AbortController();
    running.set(collisionType, { id, controller });
    //set id
    latestTaskIdRef.current = id;
    //callback
    if (onStart) onStart();
    const taskPromise = task(controller.signal).finally(() => {
      const running = runningRef.current;
      if (running.get(collisionType)?.id === id) {
        running.delete(collisionType);
      }
    });
    return { taskPromise, controller };
  };

  useEffect(() => {
    const running = runningRef.current;
    return () => {
      running.forEach((item) => item.controller.abort());
    };
  }, []);
  return { runningRef, latestTaskIdRef, registedRunner };
}

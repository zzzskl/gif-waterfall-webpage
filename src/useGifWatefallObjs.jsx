import { useRef, useState } from "react";
import useRegistedFetch from "./useRegistedFetch";
export default function useGifWaterfallObjs({ initialRequestConfig }) {
  const requestConfig = useRef(initialRequestConfig);
  const globalOffset = useRef(0);

  //gifObjs:[{webp:,height:,width:,id:,},...]
  const [gifWaterfallObjs, setGifWaterfallObjs] = useState([]);
  //status:pending, idle, empty, error, resolved
  const [status, setStatus] = useState("idle");
  const { registedRunner, latestTaskIdRef } = useRegistedFetch();

  const injectStateOfGifWatefallObjs = () => {
    const id = Math.random();
    const { taskPromise } = registedRunner({
      collisionType: "LastPreemptive",
      id,
      task: (signal) =>
        getGifWaterfallObjs({
          signal,
          requestParams: {
            offset: globalOffset.current,
            ...requestConfig.current,
          },
        }),
      onStart: () => setStatus("pending"),
    });
    taskPromise.then((mixedFlow) => {
      let currId = latestTaskIdRef.current;
      if (id !== currId) return;
      if (mixedFlow[0] === "Abort") {
        setStatus("idle");
        return;
      }
      if (mixedFlow[0] === "Empty") {
        setStatus("empty");
        return;
      }
      if (mixedFlow[0] === "Error") {
        setStatus("error");
        return;
      }
      if (mixedFlow[0] !== "Fine") return;
      setStatus("resolved");
      const gifWaterfallObjs = mixedFlow[1];
      setGifWaterfallObjs((prev) => [...prev, ...gifWaterfallObjs]);
      globalOffset.current += requestConfig.current.batchsize;
    });
  };

  return {
    gifWaterfallObjs,
    status,
    injectStateOfGifWatefallObjs,
  };
}

import getFetchRequestUrl, {
  getFetchRequestUrlParams,
} from "./getFetchRequestUrl";
import resToGifWaterfallObjs from "./resToGifWaterfallObjs";
const getGifWaterfallObjs = ({ signal, requestParams = {} }) => {
  const requestUrl = getFetchRequestUrl(
    getFetchRequestUrlParams(requestParams),
  );
  console.log(`requestUrl:${requestUrl}`);
  const fetchPromise = fetch(requestUrl, { signal })
    .then((res) => {
      return res.json();
    })
    .then((res) => ["Fine", resToGifWaterfallObjs(res)])
    .catch((err) => {
      if (err.name === "AbortError") return ["Abort", null];
      if (err.message === "EmptyResult") return ["Empty", null];
      console.error(err);
      return ["Error", err];
    });
  return fetchPromise;
};

export function getGifWaterfallObjsParams(initialRequestConfig) {
  const requestConfig = {
    batchsize: initialRequestConfig.batchsize,
    type: initialRequestConfig.type,
  };
  return initialRequestConfig;
}

import { useState, useEffect } from "react-router-dom";
import "./ImgDetailComponent.css";
import getDetailObj from "./getDetailObj.js";
import getLocalImgObj from "./getLocalImgObj.js";
import getFetchRequestUrl from "./getFetchRequestUrl.js";

export default function useImgDetailPageState({ id }) {
  const [detailObj, setDetailObj] = useState(null);
  const [localImgObj, setLocalImgObj] = useState(null);
  const [renderPhase, setRenderPhase] = useState(0);
  const [errMessage, setErrMessage] = useState([]);

  useEffect(() => {
    let isCancelled = false;
    const asyncCompoundFunc = async () => {
      setDetailObj(null);
      setLocalImgObj(null);
      setRenderPhase(0);
      setErrMessage([]);
      if (!id) {
        setErrMessage((errMessage) => [
          "id cannot be empty",
          ...errMessage.slice(1),
        ]);
        return;
      }
      const request_url = getFetchRequestUrl({
        config: "ImgDetailComponent",
        id,
      });
      console.log(request_url);
      try {
        const detailObj = await getDetailObj(request_url);
        if (isCancelled) return;
        setDetailObj(detailObj);
        setRenderPhase(1);
        const localImgObj = await getLocalImgObj(detailObj.images_original.url);
        if (isCancelled) {
          URL.revokeObjectURL(localImgObj.src);
          return;
        }
        localImgObj.onload = () => {
          setLocalImgObj(localImgObj);
          setRenderPhase(2);
        };
      } catch (err) {
        if (isCancelled) return;
        if (err.message === "FailedToGetDetailObj") {
          setErrMessage((errMessage) => {
            const newErrMessage = [...errMessage];
            newErrMessage[0] = "We cannot get detail:" + err.message;
            return newErrMessage;
          });
        }
        if (err.message === "FailedToGetLocalImgObj") {
          setErrMessage((errMessage) => {
            const newErrMessage = [...errMessage];
            newErrMessage[1] = "We cannot download image:" + err.message;
            return newErrMessage;
          });
        }
      }
    };
    asyncCompoundFunc();

    return () => {
      isCancelled = true;
      if (localImgObj) URL.revokeObjectURL(localImgObj.src);
    };
  }, [id]);
  return { detailObj, localImgObj, renderPhase, errMessage };
}

import { useEffect, useState } from "react";
import "./ImgDetailComponent.css";
import InfoDiv from "./InfoDiv";
import UserDiv from "./UserDiv";
import DownloadDiv from "./DownloadDiv";
import { FiAlertCircle } from "react-icons/fi";
import { useParams } from "react-router-dom";
import getDetailObj from "./getDetailObj.js";
import getLocalImgObj from "./getLocalImgObj.js";
import getFetchRequestUrl from "./getFetchRequestUrl.js";

function ImgDetailComponent() {
  //data: id, detailObj, localImgObj, errMessage
  //renderPhase: 0 (detailObj) 1 (localImgObj) 2
  //

  const { id } = useParams();
  const initialState = {
    detailObj: null,
    localImgObj: null,
  };
  const [detailObj, setDetailObj] = useState(initialState.detailObj);
  const [localImgObj, setLocalImgObj] = useState(initialState.localImgObj);
  const [renderPhase, setRenderPhase] = useState(0);
  const [errMessage, setErrMessage] = useState([]);

  //const renderPhase = Number(!!detailObj) + Number(!!localImgObj);
  //visual value: showP0Error, showP1Error
  let showP0Error, showP1Error;
  showP0Error = renderPhase === 0 && errMessage[renderPhase];
  showP1Error = renderPhase === 1 && errMessage[renderPhase];
  //visual value: showLoading, showDetail
  let showLoading, showDetail;
  showLoading = renderPhase !== 2 && errMessage.length===0;
  showDetail = renderPhase >= 1 && !errMessage[0];
  //visual value: showImg
  let showImg;
  showImg = renderPhase === 2 && errMessage.length===0;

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

  console.log(errMessage);

  return (
    <div key={id} className="imgdetail-component">
      {showP0Error && (
        <div>
          <h1>We cannot get detail!</h1>
          <p>{errMessage[0]}</p>
        </div>
      )}
      <div className="img-container">
        {showImg && (
          <img
            className="detailimg"
            src={localImgObj.src}
            alt={detailObj.alt}
          />
        )}

        {showLoading && (
          <div className="img-replacer">
            <FiAlertCircle size="100px" />
            IMAGE LOADING
          </div>
        )}

        {showP1Error && (
          <div className="img-error">
            <FiAlertCircle size="100px" />
            <div>We catch an error!</div>
            <ul>{errMessage[1]}</ul>
          </div>
        )}
      </div>

      {showDetail && (
        <div className="right-part">
          <DownloadDiv detailObj={detailObj} />
          <InfoDiv detailObj={detailObj} />
          <UserDiv detailObj={detailObj} />
        </div>
      )}
    </div>
  );
}

export default ImgDetailComponent;

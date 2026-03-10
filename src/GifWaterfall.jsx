import Sentinel from "./Sentinel";
import { Link } from "react-router-dom";
import useGifWaterfallState from "./useGifWaterfallState";

export default function GifWaterfall({ columnsize = 3, initialRequestConfig }) {
  const { nGroupedGifWaterfallObjs, status, injectStateOfGifWatefallObjs } =
    useGifWaterfallState({
      columnsize,
      initialRequestConfig,
    });

  //data vars:
  //status: idle, error, empty, resolved, pending
  //nGroupedGifWaterfallObjs

  //visual vars:
  //showWatrefall:true/false
  //showBigTip:errorBigTip, loadingBigTip, null
  //showTip:errorTip, emptyTip, loadingTip, null

  //logic:
  const isEmpty = nGroupedGifWaterfallObjs?.groupList?.every(
    (subArr) => subArr.length === 0,
  );
  const showWatrefall = !isEmpty;
  let showBigTip;
  if (!isEmpty) showBigTip = null;
  if ((isEmpty && status === "error") || (isEmpty && status === "empty"))
    showBigTip = "errorBigTip";
  if (
    (isEmpty && status === "pending") ||
    (isEmpty && status === "idle")
  )
    showBigTip = "loadingBigTip";

  const showTipLogicMap = {
    idle: null,
    error: showWatrefall ? "errorTip" : null,
    empty: showWatrefall ? "emptyTip" : null,
    resolved: null,
    pending: showWatrefall ? "loadingTip" : null,
  };
  const showTip = showTipLogicMap[status];

  //content mapping
  const showTipContent = {
    errorTip: "There seems to be a problem with Internet Connection",
    emptyTip: "You have hit the end of the world!",
    loadingTip: "Waiting for a moment",
  };
  const showBigTipContent = {
    errorBigTip: "Interner connnection Error",
    loadingBigTip: "Loading...",
  };

  console.log(showBigTip);
  return (
    <div className="GifWaterfall" style={{color:"white"}}>
      {showWatrefall && (
        <div className="gifwaterfall">
          {nGroupedGifWaterfallObjs.groupList.map((group) =>
            renderGifColumn(group),
          )}
        </div>
      )}
      {showBigTip && (
        <div className="bigtip">
          <h2>{showBigTipContent[showBigTip]}</h2>
        </div>
      )}
      {showTip && (
        <div>
          <h3>{showTipContent[showTip]}</h3>
        </div>
      )}
      <Sentinel callback={() => injectStateOfGifWatefallObjs()}></Sentinel>
    </div>
  );
}

const renderGifColumn = (group) => {
  return (
    <div className="gifcolumn">
      {group.map((element) => {
        return (
          <div
            className="gifobj"
            style={{
              height: "auto",
            }}
          >
            <Link to={`/detail/${element.id}`}>
              <img src={element.webp} alt="" className="gifimg" />
            </Link>
          </div>
        );
      })}
    </div>
  );
};

export function GifWaterfallParams({ initialRequestConfig, columnsize }) {
  return { initialRequestConfig, columnsize };
}

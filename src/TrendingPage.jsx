import "./TrendingPage.css";
import GifWaterfall, { GifWaterfallParams } from "./GifWaterfall";
import useElementScrollWidth from "./useElementScrollWidth";
import doubleStepFunction from "./DoubleStepFunction";
import useWindowWidthState from "./useWindowWidthState";
import QuickScrollBar from "./QuickScrollBar";
export default function TrendingPage() {
  const { scrollWidth: h1ScrollWidth, refCallback } = useElementScrollWidth();
  const { scrollWidth: pageWidth, refCallback: refCallback2 } =
    useElementScrollWidth();

  const width = useWindowWidthState();

  //visual config
  const twoSidesSpare = 120;
  const oneColumnSize = 200;
  const columnsize = Math.max(
    1,
    Math.floor((width - twoSidesSpare) / oneColumnSize) + 1,
  );
  const batchsize = 10;
  const marginLeftRate = doubleStepFunction(
    pageWidth / h1ScrollWidth,
    1,
    0,
    2,
    0.15,
    (1 - h1ScrollWidth / pageWidth) / 2,
    1,
    30,
  );
  let marginLeft = marginLeftRate * pageWidth;
  if (!marginLeft) marginLeft = "auto";

  return (
    <>
      <QuickScrollBar></QuickScrollBar>
      <div className="space" ref={refCallback2}></div>
      <div
        className="header"
        style={{
          paddingLeft: marginLeft,
          visibility: h1ScrollWidth < pageWidth ? "visible" : "hidden",
        }}
      >
        <div className="head" ref={refCallback}>
          This is TrendingPage
        </div>
        <div className="small">— explore your liked ones</div>
      </div>
      <div className="space"></div>

      <GifWaterfall
        {...GifWaterfallParams({
          initialRequestConfig: { type: "trending", batchsize },
          columnsize,
        })}
      ></GifWaterfall>
    </>
  );
}

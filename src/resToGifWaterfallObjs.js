import dataObjToGifWaterfallObj from "./dataObjToGifWaterfallObj";

export default function resToGifWaterfallObjs(res) {
  // eslint-disable-next-line no-useless-catch
  try {
    const GifWaterfallObjs = res.data
      .map(dataObjToGifWaterfallObj)
      .filter(Boolean);
    if (!GifWaterfallObjs.length) throw new Error("EmptyResult");
    return GifWaterfallObjs;
  } catch (error) {
    throw error;
  }
}
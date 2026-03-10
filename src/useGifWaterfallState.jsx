import useGifWaterfallObjs from "./useGifWatefallObjs";
export default function useGifWaterfallState({
  columnsize,
  initialRequestConfig,
}) {
  const { gifWaterfallObjs, status, injectStateOfGifWatefallObjs } =
    useGifWaterfallObjs({ initialRequestConfig });

  function nGrouplifyGifWaterfallObjs(gifWaterfallObjs) {
    const nGroupedGifWaterfallObjs = {
      groupsHeight: new Array(columnsize).fill(0),
      groupList: Array.from({ length: columnsize }, () => []),
    };
    gifWaterfallObjs.forEach((elem) => {
      const targetGroupIndex = nGroupedGifWaterfallObjs.groupsHeight.reduce(
        (minIndex, currGroupHeight, currIndex, array) => {
          if (currGroupHeight < array[minIndex]) return currIndex;
          return minIndex;
        },
        0,
      );
      nGroupedGifWaterfallObjs.groupList[targetGroupIndex].push(elem);
      nGroupedGifWaterfallObjs.groupsHeight[targetGroupIndex] += elem.height;
    });
    return nGroupedGifWaterfallObjs;
  }
  const nGroupedGifWaterfallObjs = nGrouplifyGifWaterfallObjs(gifWaterfallObjs);

  return {
    nGroupedGifWaterfallObjs,
    status,
    injectStateOfGifWatefallObjs,
  };
}

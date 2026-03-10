export default function dataObjToGifWaterfallObj(dataObj) {
    try {
        const gifWaterfallObj = {};
        gifWaterfallObj.webp = dataObj.images.fixed_width.webp;
        gifWaterfallObj.height = Number(dataObj.images.fixed_width.height);
        gifWaterfallObj.width = Number(dataObj.images.fixed_width.width);
        gifWaterfallObj.id = dataObj.id;
        if (Object.values(gifWaterfallObj).some((value) => !value))
            throw new Error("necessary field is empty");
        return gifWaterfallObj;
    } catch (error) {
        return null;
    }
}
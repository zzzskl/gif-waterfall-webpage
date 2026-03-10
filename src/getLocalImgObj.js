
const getLocalImgObj = async (targetImgUrl) => {
    try {
        const res = await fetch(targetImgUrl);
        const blob = await res.blob();
        const localImgUrl = URL.createObjectURL(blob);
        const localImgObj = new Image();
        localImgObj.src = localImgUrl;
        return localImgObj;
    } catch (err) {
        console.error(err);
        throw new Error("FailedToGetLocalImgObj");
    }
};

export default getLocalImgObj;
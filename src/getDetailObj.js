import dataObjToDetailObj from "./dataObjToDetailObj";

const getDetailObj = async (request_url) => {
    try {
        const res = await fetch(request_url);
        const resObj = await res.json();
        const dataObj = resObj.data;
        const detailObj = dataObjToDetailObj(dataObj);
        return detailObj;
    } catch (err) {
        console.error(err);
        throw new Error("FailedToGetDetailObj");
    }
};

export default getDetailObj;
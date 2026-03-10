export default function getFetchRequestUrl(args) {
  const { config } = args;
  const apikey = import.meta.env.VITE_API_KEY;
  let devErrorFlag = false;
  let completeUrl;
  if (config === "trending") {
    const baseUrl = "https://api.giphy.com/v1/gifs/trending";
    const { rating = "g", bundle = "messaging_non_clips" } = args;
    const { offset, limit } = args;
    if (!offset || !limit) if (offset !== 0) devErrorFlag = args;
    completeUrl = `${baseUrl}?api_key=${apikey}&rating=${rating}&bundle=${bundle}&offset=${offset}&limit=${limit}`;
  } else if (config === "ImgDetailComponent") {
    const baseUrl = "https://api.giphy.com/v1/gifs/";
    const { rating = "r", id } = args;
    if (!id) devErrorFlag = true;
    completeUrl = `${baseUrl}${id}?api_key=${apikey}&rating=${rating}`;
  } else if (config === "getSuggestion") {
    const { inputValue } = args;
    if (!inputValue) devErrorFlag = true;
    completeUrl = `https://api.giphy.com/v1/tags/related/${inputValue}?api_key=${apikey}`;
  } else if (config === "SearchPage") {
    const baseUrl = "https://api.giphy.com/v1/gifs/search";
    const { rating = "g", bundle = "messaging_non_clips" } = args;
    const { offset = 0, limit = 1 } = args;
    const { lang = "en", keyword } = args;
    if (!keyword) devErrorFlag = true;
    completeUrl =
      baseUrl +
      "?" +
      new URLSearchParams({
        rating,
        bundle,
        offset: String(offset),
        limit: String(limit),
        lang,
        q: keyword,
        api_key: apikey,
      }).toString();
  } else {
    devErrorFlag = true;
  }

  if (devErrorFlag) {
    console.error(args);
    throw new Error("dev error");
  }
  return completeUrl;
}
/**
 * param {{config:"trending"|"SearchPage"|"ImgDetailComponent"|"getSuggestion"}} _
 * @param {Object} args
 * @param {"trending" | "SearchPage"| "ImgDetailComponent"| "getSuggestion"} args.config
 */
export function getFetchRequestUrlParams({ config, batchsize, type, limit, offset, keyword, bundle, lang }) {
  const newArgs = { limit: batchsize, config: type };
  return {
    ...arguments[0],
    ...newArgs,
  };
}

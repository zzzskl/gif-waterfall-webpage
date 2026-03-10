import { useEffect, useState } from "react";
import getFetchRequestUrl from "./getFetchRequestUrl.js";
export default function useSearchPanelState() {
  const [inputValue, setInputValue] = useState("");
  const [suggestionList, setSuggestionList] = useState(null);

  const notifyUpdateInputValue = (updateValue) => {
    setInputValue(updateValue);
  };

  useEffect(() => {
    if (!inputValue) return;
    let isCancelled;
    const run = async () => {
      try {
        const suggestionList = await getSuggestionListTask(inputValue);
        if (isCancelled) return;
        setSuggestionList(suggestionList);
      } catch (err) {
        console.error(err);
      }
    };
    run();

    return () => {
      isCancelled = true;
    };
  }, [inputValue]);

  return { inputValue, notifyUpdateInputValue, suggestionList };
}

const getSuggestionListTask = async (inputValue) => {
  try {
    const requestUrl = getFetchRequestUrl({
      config: "getSuggestion",
      inputValue,
    });
    const res = await fetch(requestUrl);
    const suggestionResult = await res.json();
    return suggestionResult.data.map((x) => x.name);
  } catch (err) {
    console.error(err);
    throw new Error("FailedToGetSuggestion");
  }
};

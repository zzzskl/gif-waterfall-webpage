import { useSearchParams } from "react-router-dom";
import GifWaterfall from "./GifWaterfall";
import SearchPanel from "./SearchPanel";
export default function SearchPage() {
  const columnsize = 3;
  const batchsize = 20;
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get("keyword");

  return (
    <>
      <SearchPanel></SearchPanel>
      {!keyword && (
        <div
          style={{
            padding: "100px",
          }}
        >
          Please type the keyword in the panel
        </div>
      )}
      {keyword && (
        <GifWaterfall
          key={keyword}
          initialRequestConfig={{
            keyword,
            type: "SearchPage",
            columnsize: columnsize,
            batchsize: batchsize,
          }}
        ></GifWaterfall>
      )}
    </>
  );
}

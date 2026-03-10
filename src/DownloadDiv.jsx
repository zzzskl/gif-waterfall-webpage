import "./ImgDetailComponent.css"
import { FiDownload } from "react-icons/fi";

function DownloadDiv({ detailObj }) {
  const detailObj_img_url = detailObj?.images_original?.url || "";
  let trigToast = 0;
  function handleDownload(url) {
    if(!url) trigToast++;
    fetch(url)
      .then((response) => {
        return response.blob();
      })
      .then((blob) => {
        const blobUrl = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = `${detailObj.id}.gif`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(blobUrl);
      })
      .catch((err) => console.log("failed to download", err));
  }

  return (
    <div className="download-div">
      <button
        className="download-btn"
        onClick={() => handleDownload(detailObj_img_url)}
      >
        <FiDownload size={"50px"}></FiDownload>
        Download
      </button>
      <Toast text="Invalid Url" trigger={trigToast}></Toast>
    </div>
  );
}
import Toast from "./Toast";

export default DownloadDiv;

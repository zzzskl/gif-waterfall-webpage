import TwoColumnContainer from "./TwoColumnContainer";
import PopComponent from "./PopComponent";
import { FiInfo } from "react-icons/fi";
import "./InfoDiv.css";

function InfoDiv({ detailObj }) {
  const detailObj_id = detailObj?.id || "Unknown";
  const detailObj_type = detailObj?.type || "Unknown";
  const detailObj_size = [
    detailObj?.images_original?.width || "Unclear",
    detailObj?.images_original?.height || "Unclear",
  ];
  const detailObj_title = detailObj?.title || "No Title";

  const temp1 =
    detailObj?.trending_datetime !== "0000-00-00 00:00:00" &&
    detailObj?.trending_datetime;
  const detailObj_trending_datetime = temp1 || "Unknown Date";
  const temp2 =
    detailObj?.import_datetime !== "0000-00-00 00:00:00" &&
    detailObj?.import_datetime;
  const detailObj_import_datetime = temp2 || "Unknown Date";

  const Popup = (
    <TwoColumnContainer
      style={{
        color: "rgba(95, 94, 94, 1)",
        fontSize: "16px",
      }}
    >
      <p>id:{detailObj_id}</p>
      <p>type:{detailObj_type}</p>
      <p>trending time:{detailObj_trending_datetime}</p>
      <p>import time:{detailObj_import_datetime}</p>
      <p>
        width*height:{detailObj_size[1]}*{detailObj_size[0]}{" "}
      </p>
      <p>title:{detailObj_title}</p>
    </TwoColumnContainer>
  );

  return (
    <div className="info-div">
      <PopComponent
        Popup={Popup}
        trigConfig={{ onMouseEnter: "open", onMouseLeave: "close" }}
      >
        <button className="info-btn">
          <FiInfo size={"50px"}></FiInfo>
          Info
        </button>
      </PopComponent>
    </div>
  );
}

export default InfoDiv;

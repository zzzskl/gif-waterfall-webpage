import "./ImgDetailComponent.css";
import PopComponent from "./PopComponent";
import "./UserDiv.css";
import { FiLink, FiInstagram, FiUser } from "react-icons/fi";
import { useState } from "react";

function UserDiv({ detailObj }) {
  const [isShowAvatar, setIsShowAvatar] = useState(false);

  const detailObj_avatar_url = detailObj?.user?.avatar_url || "";
  const detailobj_username = detailObj?.user?.display_name || "Secret User";
  const detailObj_profile_url = detailObj?.user?.profile_url || "";
  const detailobj_website_url = detailObj?.user?.website_url || "";
  const detailobj_instagram_url = detailObj?.user?.instagram_url || "";
  const detailobj_description =
    detailObj?.user?.description || "This one is too lazy to say something";

  const avatarReplacer = (
    <div
      style={{
        width: "50px",
        height: "50px",
        backgroundColor: "black",
      }}
    ></div>
  );

  const userCard = (
    <div className="usercard-div">
      <div className="usercard-avatar">
        {isShowAvatar&&(
          <img
            src={detailObj_avatar_url}
            alt=""
            className="usercard-img"
            onload={() => setIsShowAvatar(true)}
          />
        )}
        {!isShowAvatar && avatarReplacer}
      </div>
      <div className="usercard-username">
        <span>{detailobj_username}</span>
        <a href={detailObj_profile_url}>
          <FiLink size="16px"></FiLink>
        </a>
      </div>
      <div className="usercard-website">
        {detailobj_website_url && (
          <a href={detailobj_website_url}>{detailobj_website_url}</a>
        )}
      </div>
      <div className="usercard-socialmedia">
        {detailobj_instagram_url && (
          <a href={detailobj_instagram_url}>
            <FiInstagram size="16px" />
          </a>
        )}
      </div>
      <div className="usercard-description">
        <p>{detailobj_description}</p>
      </div>
    </div>
  );

  return (
    <div className="user-div">
      <PopComponent Popup={userCard} trigConfig={{onMouseEnter:"open",onMouseLeave:"close"}}>
        <button className="user-btn">
          <FiUser size="50px"></FiUser>User
        </button>
      </PopComponent>
    </div>
  );
}

export default UserDiv;

import { useEffect, useState } from "react";
import useSearchPanelState from "./useSearchPanelState";
import PopComponent from "./PopComponent";
import { Link, useNavigate } from "react-router-dom";

export default function SearchPanel() {
  const { inputValue, notifyUpdateInputValue, suggestionList } =
    useSearchPanelState();
  const [displayValue, setDisplayValue] = useState("");
  const navigate = useNavigate();

  const showPopup = !!suggestionList;

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      notifyUpdateInputValue(displayValue);
      navigate(`/search?keyword=${displayValue}`);
    }
  };
  const handleOnChange = (e) => {
    setDisplayValue(e.target.value);
  };
  useEffect(() => {
    const timerId = setTimeout(() => {
      notifyUpdateInputValue(displayValue);
    }, 3000);
    return () => {
      clearTimeout(timerId);
    };
  }, [displayValue]);

  const Popup = showPopup && (
    <div style={{ width: "300px" }}>
      <li>
        {suggestionList.map((name) => (
          <ul>
            <Link to={`/search?keyword=${name}`}>{name}</Link>
          </ul>
        ))}
      </li>
    </div>
  );

  return (
    <div className="search-panel" style={{ width: "300px", height: "60px" }}>
      <PopComponent
        Popup={Popup}
        trigConfig={{
          onClick: "toggle",
          onMouseLeave: "close",
          onSignals: "open",
          onPopupMouseEnter: "open",
          onPopupMouseLeave: "close",
        }}
        signal={[suggestionList]}
      >
        <input
          onKeyDown={handleKeyDown}
          onChange={handleOnChange}
          value={displayValue}
          style={{
            width: "100%",
            height: "100%",
          }}
        ></input>
      </PopComponent>
    </div>
  );
}

import "./QuickScrollBar.css";
import useQuickScrollBarState from "./useQuickScrollBarState";

export default function QuickScrollBar() {
  //config value
  //step=50
  //data vars:
  //tickCount
  //activeIndex

  const { tickCount, activeIndex, step } = useQuickScrollBarState();


  const handleOnclick = (index) => {
    const targetY = index * step;
    window.scrollTo({
      top: targetY,
      behavior: "smooth",
    });
  };

  return (
    <div className="quick-scroll-bar">
      {Array.from({ length: tickCount }).map((_, index) => (
        <div
          key={index}
          className={`tick ${index === activeIndex ? "active" : ""}`}
          onClick={() => handleOnclick(index)}
        >
          {index + 1}
        </div>
      ))}
    </div>
  );
}

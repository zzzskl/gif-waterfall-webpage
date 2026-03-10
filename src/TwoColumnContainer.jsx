import React from "react";

function TwoColumnContainer({ children, style}) {
  const count = React.Children.count(children);

  let gridStyle = {
    display: "grid",
    gap: "1px 4px",
    minWidth:"200px",
    maxHeight:"300px",
    gridTemplateColumns: "1fr",
  };

  if (count > 5) {
    gridStyle.gridTemplateColumns = "1fr 1fr";
    gridStyle.minWidth = "400px";
  }
  if (count > 10) {
    gridStyle.maxHeight = "300px";
    gridStyle.overflowY = "auto";
  }

  return <div style={{...style,...gridStyle}}>{children}</div>;
}

export default TwoColumnContainer;

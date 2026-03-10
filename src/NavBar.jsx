import NavTab from "./NavTab";

export default function NavBar({ children, style }) {
  return (
    <div
      className="NavBar"
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        gap: "20px",

        width: "fit-content",
        height: "auto",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

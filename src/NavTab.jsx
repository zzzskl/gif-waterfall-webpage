import "./NavTab.css";
import { NavLink } from "react-router-dom";

export default function NavTab({ text, to }) {
  return (
    <div className="NavTab wrapper">
      <NavLink to={to}>{text}</NavLink>
    </div>
  );
}

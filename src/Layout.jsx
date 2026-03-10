import "./Layout.css";
import NavTab from "./NavTab";
import NavBar from "./NavBar";
import { Outlet, useLocation, useParams } from "react-router-dom";
export default function Layout() {
  const { pathname } = useLocation();
  const { id } = useParams();

  const showNav = pathname !== "/";
  const showDetailNav = pathname.startsWith(`/detail/${id}`);

  const layoutClass = `layout layout--${pathname.split("/")[1] || "home"}`;

  return (
    <div className={layoutClass}>
      {showNav && (
        <div className="navarea">
          <NavBar>
            <NavTab text={"Home"} to={"/"}></NavTab>
            <NavTab text={"Trending"} to={"/trending"}></NavTab>
            <NavTab text={"Search"} to={"/search"}></NavTab>

            {showDetailNav && (
              <NavTab text={"Detail"} to={`/detail/${id}`}></NavTab>
            )}
          </NavBar>
          <hr className="nav-hr"></hr>
        </div>
      )}

      <Outlet></Outlet>
    </div>
  );
}

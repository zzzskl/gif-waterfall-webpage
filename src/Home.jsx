import { Link } from "react-router-dom";
export default function Home() {
  return (
    <>
      <h1
        style={{
          color: "white",
        }}
      >
        This is Home
      </h1>
      <div>
        <Link
          style={{
            color: "rgb(197, 163, 255)",
          }}
          to="/trending"
        >
          Look for some trending gifs
        </Link>
      </div>
      <div>
        <Link
          style={{
            color: "rgb(197, 163, 255)",
          }}
          to="/search"
        >
          Search for what you want
        </Link>
      </div>
      <Link to=""></Link>
    </>
  );
}

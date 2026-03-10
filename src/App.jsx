import { BrowserRouter, Route, Routes } from "react-router-dom";
import ImgDetailComponent from "./ImgDetailComponent";
import TrendingPage from "./TrendingPage";
import SearchPage from "./SearchPage";
import Layout from "./Layout";
import Home from "./Home";
export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />}></Route>
            <Route path="/detail/:id" element={<ImgDetailComponent />}></Route>
            <Route path="/trending" element={<TrendingPage />} />
            <Route path="/search" element={<SearchPage></SearchPage>}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

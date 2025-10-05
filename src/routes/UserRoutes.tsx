import { Routes, Route } from "react-router-dom";
import Navbar from "../layout/userLayout/Navbar/Navbar";
import Home from "../pages/user/Home/Home";
import About from "../pages/user/About/About";
import Project from "../pages/user/project/Project";
import DetailsProject from "../pages/user/DetailsProject/DetailsProject";
import Contact from "../pages/user/Contact/Contact";
import Blog from "../pages/user/Blog/Blog";

function UserRoutes() {
  return (
    <Routes>
      <Route element={<Navbar />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/project" element={<Project />} />
        <Route path="/project/details/:id" element={<DetailsProject />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
      </Route>
    </Routes>
  );
}

export default UserRoutes;

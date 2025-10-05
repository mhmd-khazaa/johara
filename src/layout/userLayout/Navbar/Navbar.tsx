import { Link, Outlet } from "react-router-dom";
import Logo from "../../../assets/images/jOHARA_lOGO.png";
import Footer from "../Footer/Footer";

const Navbar = () => {
  return (
    <div>
      {/* Navbar */}
      <header
        className="fixed w-full z-50 flex justify-between items-center px-16 py-5 "
        style={{
          backgroundColor: "#0000000D",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          boxShadow: "0 4px 30px rgba(0,0,0,0.1)",
        }}
      >
        <div className="flex items-center space-x-3 text-white text-2xl font-extrabold drop-shadow-lg">
          <img src={Logo} alt="Johara Logo" className="h-10" />
          {/* <span>JOHARA</span> */}
        </div>
        <nav className="flex space-x-8 font-semibold text-white">
          {["About", "Our project", "Blog", "Contact"].map((item) => {
            const path =
              item === "Our project" ? "/project" : `/${item.toLowerCase()}`;
            return (
              <Link
                key={item}
                to={path}
                className="relative hover:text-[#ACC1AB] transition-colors duration-300"
              >
                {item}
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Main content with spacing for fixed navbar */}
      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Navbar;

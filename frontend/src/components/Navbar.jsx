import { useNavigate } from "react-router-dom";
import netflixLogo from "../assets/netflix-logo.png";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const goHome = () => {
    navigate("/browse");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-20 bg-gradient-to-b from-black/90 to-transparent px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <img
          src={netflixLogo}
          alt="Netflix"
          className="h-8 cursor-pointer"
          onClick={goHome}
        />
      </div>
      <button
        onClick={handleLogout}
        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded text-sm font-semibold"
      >
        Logout
      </button>
    </nav>
  );
}

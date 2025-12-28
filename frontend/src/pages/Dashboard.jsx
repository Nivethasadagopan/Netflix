import Navbar from "../components/Navbar.jsx";

export default function Dashboard() {
  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />
      <div className="pt-24 px-8">
        <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
        <p className="text-gray-300">
          This could show watch history, continue watching, or user profile.
        </p>
      </div>
    </div>
  );
}

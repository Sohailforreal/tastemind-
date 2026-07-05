import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-zinc-900 text-white shadow-md">
      <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-amber-500">
        <img src="/logo.png" alt="TasteMind" className="h-9 w-9 rounded-full object-cover" onError={(e) => e.target.style.display = 'none'} />
        TasteMind
      </Link>
      <div className="flex gap-6 text-sm font-medium items-center">
        <Link to="/" className="hover:text-amber-500">Home</Link>
        <Link to="/menu" className="hover:text-amber-500">Menu</Link>
        <Link to="/about" className="hover:text-amber-500">About</Link>
        <Link to="/contact" className="hover:text-amber-500">Contact</Link>
        {user ? (
          <>
            <span className="text-amber-400">Hi, {user.name}</span>
            <button onClick={logout} className="hover:text-amber-500">Logout</button>
          </>
        ) : (
          <Link to="/login" className="hover:text-amber-500">Login</Link>
        )}
      </div>
    </nav>
  );
}
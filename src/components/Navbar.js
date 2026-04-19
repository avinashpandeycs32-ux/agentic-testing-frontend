export default function Navbar() {
  return (
    <header className="flex items-center justify-between px-8 py-4 shadow-sm">
      
      {/* Logo */}
      <div className="text-2xl font-bold text-blue-600">
        Seamless
      </div>

      {/* Links */}
      <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
        <a href="#">About us</a>
        <a href="#">Solutions</a>
        <a href="#">Pricing</a>
        <a href="#">Resources</a>
      </nav>

      {/* Buttons */}
      <div className="flex gap-4">
        <button className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Login
        </button>

        {/* <button className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Get Started
        </button> */}
      </div>
    </header>
  );
}
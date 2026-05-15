import brandLogo from '../assets/brand_logo.png'

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-28 py-6 bg-white">

      {/* Nike Logo */}
      <img
        src={brandLogo}
        alt="Nike Logo"
        className="h-6"
      />

      {/* Nav Links */}
      <div className="flex gap-8 text-xs">
        <a href="#">MENU</a>
        <a href="#">LOCATION</a>
        <a href="#">ABOUT</a>
        <a href="#">CONTACT</a>
      </div>

      {/* Login Button */}
      <button className="bg-red-600 text-white text-xs font-bold px-4 py-2">
        Login
      </button>

    </nav>
  )
}

export default Navbar
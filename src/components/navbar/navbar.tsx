const navLinks = [
  { label: "Store" },
  { label: "Mac" },
  { label: "iPhone" },
  { label: "Watch" },
  { label: "Vision" },
  { label: "AirPods" },
];

const NavBar = () => {
  return (
    <header className="bg-black">
      <nav className="  flex items-center justify-between text-white">
        {/* Logo */}
        <div className="flex-shrink-0">
          <img src="/logo.svg" alt="Apple logo" className="h-8" />
        </div>

        {/* Navigation links */}
        <ul className="hidden md:flex gap-8 mx-auto font-medium">
          {navLinks.map(({ label }) => (
            <li key={label}>
              <a href={`#${label.toLowerCase()}`} className="hover:text-gray-300">
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side buttons */}
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-800 rounded">
            <img src="/search.svg" alt="Search" className="h-5 w-5" />
          </button>
          <button className="p-2 hover:bg-gray-800 rounded">
            <img src="/cart.svg" alt="Cart" className="h-5 w-5" />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default NavBar;

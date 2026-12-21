
function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">MOVIEFLIX</h1>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="#popular">Popular</a>
        <a href="#watchlist">My Watchlist</a>
      </div>

      <div className="profile">
        Guest
      </div>
    </nav>
  );
}

export default Navbar;

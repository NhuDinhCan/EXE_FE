import "../styles/Header.css";

function Header() {
  return (
    <header className="header">
      <h2 className="logo">My Website</h2>

      <nav className="nav">
        <a href="/">Home</a>
        <a href="/about">About</a>
      </nav>
    </header>
  );
}

export default Header;
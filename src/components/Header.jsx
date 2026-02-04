import SearchBar from "./SearchBar";

function Header({ onSearch }) {
  return (
    <header className="header">
      <h1>My Portfolio</h1>
      <SearchBar onSearch={onSearch} />
    </header>
  );
}

export default Header;
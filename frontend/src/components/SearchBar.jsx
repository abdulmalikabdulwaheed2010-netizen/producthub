import { Search } from 'lucide-react';

function SearchBar({ search, setSearch }) {
  return (
    <div className="search-bar">
      <Search size={20} />

      <input
        type="text"
        placeholder="Search products by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
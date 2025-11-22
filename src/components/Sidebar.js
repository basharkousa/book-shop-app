// src/components/Sidebar.jsx

export default function Sidebar({
                                    searchTerm, onSearchChange, categories, selectedCategory,
                                    onCategoryChange,
                                }) {
    return (
        <aside className="sidebar">
            <h2>Filters</h2>

            <div className="sidebar-section">
                <label htmlFor="search">Search</label>
                <input
                    id="search"
                    type="text"
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search books..."
                />
            </div>

            <div className="sidebar-section">
                <p>Categories</p>
                <ul className="category-list">
                    {categories.map((cat) => (
                        <li key={cat}>
                            <button
                                className={
                                    cat === selectedCategory
                                        ? "category-btn active"
                                        : "category-btn"
                                }
                                onClick={() => onCategoryChange(cat)}
                            >
                                {cat}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </aside>
    );
}

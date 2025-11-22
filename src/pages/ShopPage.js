import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import BooksGrid from "../components/BooksGrid";

const categories = ["All", "Art", "Business", "Kids", "Biography"];

export default function ShopPage() {
    const [searchTerm, setSearchTerm] = useState("React");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchBooks() {
            setLoading(true);
            setError("");
            try {
                const query = searchTerm.trim() === "" ? "books" : searchTerm.trim();
                const categoryQuery =
                    selectedCategory === "All" ? "" : `+subject:${selectedCategory}`;

                const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
                    query + categoryQuery
                )}`;

                const res = await fetch(url);
                const data = await res.json();

                if (!data.items) {
                    setBooks([]);
                    setLoading(false);
                    return;
                }

                const formattedBooks = data.items.map((item) => {
                    const info = item.volumeInfo || {};
                    return {
                        id: item.id,
                        title: info.title || "No title",
                        author: info.authors ? info.authors.join(", ") : "Unknown author",
                        image: info.imageLinks
                            ? info.imageLinks.thumbnail
                            : "",
                    };
                });

                setBooks(formattedBooks);
            } catch (err) {
                setError("Something went wrong.");
            } finally {
                setLoading(false);
            }
        }

        fetchBooks();
    }, [searchTerm, selectedCategory]);

    return (
        <div className="shop-page">
            <header className="shop-header">
                <h1>Book Shop</h1>
                <p>Search and explore books from Google Books API.</p>
            </header>

            <div className="shop-layout">
                <Sidebar
                    searchTerm={searchTerm}
                    onSearchChange={(value) => setSearchTerm(value)}
                    categories={categories}
                    selectedCategory={selectedCategory}
                    onCategoryChange={(cat) => setSelectedCategory(cat)}
                />

                <main className="shop-main">
                    {loading && <p>Loading...</p>}
                    {error && <p className="error-text">{error}</p>}
                    {!loading && !error && books.length === 0 && (
                        <p>No results found.</p>
                    )}

                    {!loading && !error && books.length > 0 && (
                        <BooksGrid books={books} />
                    )}
                </main>
            </div>
        </div>
    );
}

// src/components/BookCard.jsx

export default function BookCard({ book }) {
    return (
        <div className="book-card">
            <img className="book-image" src={book.image} alt={book.title} />
            <h3 className="book-title">{book.title}</h3>
            <p className="book-author">{book.author}</p>
        </div>
    );
}

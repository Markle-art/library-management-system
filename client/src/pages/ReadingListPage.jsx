
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function ReadingListPage() {
  const { readingList, removeBook, clearList } = useReadingList();

  return (
    <main className="reading-list-page">
      <header className="catalog-header">
        <p className="eyebrow">YOUR PERSONAL COLLECTION</p>
        <h1>My Reading List</h1>
        <p>
          {readingList.length}{' '}
          {readingList.length === 1 ? 'book' : 'books'} saved for later.
        </p>
      </header>

      {readingList.length === 0 ? (
        <section className="empty-reading-list">
          <h2>Your reading list is empty</h2>
          <p>Explore the catalog and save books you'd like to read.</p>
          <Link to="/" className="details-link">
            Browse Books
          </Link>
        </section>
      ) : (
        <>
          <div className="reading-list-actions">
            <button type="button" onClick={clearList}>
              Clear Reading List
            </button>
          </div>

          <section className="book-grid">
            {readingList.map((book) => (
              <article className="book-card" key={book.id}>
                <div className="book-cover">
                  <span>📖</span>
                </div>

                <div className="book-info">
                  <h3>{book.title}</h3>
                  <p className="book-author">By {book.author}</p>
                  <p className="book-genre">
                    {book.genre?.name || 'Uncategorized'}
                  </p>

                  <Link
                    to={`/books/${book.id}`}
                    className="details-link"
                  >
                    View details
                  </Link>

                  <button
                    type="button"
                    className="remove-reading-list-button"
                    onClick={() => removeBook(book.id)}
                  >
                    Remove from Reading List
                  </button>
                </div>
              </article>
            ))}
          </section>
        </>
      )}
    </main>
  );
}

export default ReadingListPage;

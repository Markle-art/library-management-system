
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function BookDetail() {
  const { id } = useParams();
  const { readingList, addBook, removeBook } = useReadingList();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [borrowLoading, setBorrowLoading] = useState(false);
  const [borrowMessage, setBorrowMessage] = useState('');
  const [borrowError, setBorrowError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBook() {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/books/${id}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? 'Book not found.'
              : 'Failed to load book details.',
          );
        }

        const result = await response.json();
        setBook(result);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBook();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <p className="status-message">Loading book details...</p>;
  }

  if (error) {
    return (
      <main className="detail-page">
        <p className="error-message">{error}</p>
        <Link to="/">Back to catalog</Link>
      </main>
    );
  }

  if (!book) return null;

  const isInReadingList = readingList.some(
    (item) => item.id === book.id,
  );

  function handleReadingListToggle() {
    if (isInReadingList) {
      removeBook(book.id);
    } else {
      addBook(book);
    }
  }
  async function handleBorrowRequest() {
  const token = localStorage.getItem('access_token');

  if (!token) {
    setBorrowError('Please log in to submit a borrow request.');
    setBorrowMessage('');
    return;
  }

  setBorrowLoading(true);
  setBorrowError('');
  setBorrowMessage('');

  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/borrow-requests`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ bookIds: [book.id] }),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || 'Could not submit borrow request.',
      );
    }

    setBorrowMessage('Borrow request submitted successfully.');
  } catch (err) {
    setBorrowError(err.message);
  } finally {
    setBorrowLoading(false);
  }
}

  return (
    <main className="detail-page">
      <Link to="/" className="back-link">
        ← Back to catalog
      </Link>

      <article className="book-detail-card">
        <div className="detail-cover">📖</div>

        <div className="detail-info">
          <p className="eyebrow">BOOK DETAILS</p>
          <h1>{book.title}</h1>
          <p className="detail-author">By {book.author}</p>

          <dl className="book-metadata">
            <div>
              <dt>Genre</dt>
              <dd>{book.genre?.name || 'Uncategorized'}</dd>
            </div>

            <div>
              <dt>ISBN</dt>
              <dd>{book.isbn || 'Not available'}</dd>
            </div>

            <div>
              <dt>Published year</dt>
              <dd>{book.publishedYear || 'Not available'}</dd>
            </div>

            <div>
              <dt>Total copies</dt>
              <dd>{book.totalCopies}</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={handleReadingListToggle}
          >
            {isInReadingList
              ? 'Remove from Reading List'
              : 'Add to Reading List'}
           </button>

          <button
            type="button"
            onClick={handleBorrowRequest}
            disabled={borrowLoading}
          >
            {borrowLoading ? 'Submitting...' : 'Request to Borrow'}
          </button>

          {borrowMessage && (
            <p className="success-message">{borrowMessage}</p>
          )}

          {borrowError && (
            <p className="error-message">{borrowError}</p>
          )}
           </div>
      </article>
    </main>
  );
}

export default BookDetail;
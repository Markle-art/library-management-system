
import { useCallback, useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

const emptyForm = {
  title: '',
  author: '',
  isbn: '',
  totalCopies: '1',
  genreId: '',
};

function AdminBooks() {
  const [books, setBooks] = useState([]);
  const [genres, setGenres] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const token = localStorage.getItem('access_token');

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `${API_URL}/books?page=${page}&limit=10`,
      );

      if (!response.ok) {
        throw new Error('Could not load books.');
      }

      const result = await response.json();

      setBooks(result.data || []);
      setPagination(result.pagination || null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page]);

  const fetchGenres = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/genres`);

      if (!response.ok) {
        throw new Error('Could not load genres.');
      }

      const result = await response.json();
      setGenres(Array.isArray(result) ? result : result.data || []);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  useEffect(() => {
    fetchGenres();
  }, [fetchGenres]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  function handleEdit(book) {
    setEditingId(book.id);

    setForm({
      title: book.title || '',
      author: book.author || '',
      isbn: book.isbn || '',
      totalCopies: String(book.totalCopies),
      genreId: String(book.genreId),
    });

    setMessage('');
    setError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setMessage('');

    const payload = {
      title: form.title.trim(),
      author: form.author.trim(),
      totalCopies: Number(form.totalCopies),
      genreId: Number(form.genreId),
    };

    if (form.isbn.trim()) {
      payload.isbn = form.isbn.trim();
    }

    try {
      const response = await fetch(
        editingId
          ? `${API_URL}/books/${editingId}`
          : `${API_URL}/books`,
        {
          method: editingId ? 'PATCH' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || 'Could not save the book.',
        );
      }

      setMessage(
        editingId
          ? 'Book updated successfully.'
          : 'Book added successfully.',
      );

      resetForm();
      await fetchBooks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(book) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${book.title}"?`,
    );

    if (!confirmed) return;

    setError('');
    setMessage('');

    try {
      const response = await fetch(
        `${API_URL}/books/${book.id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || 'Could not delete the book.',
        );
      }

      setMessage('Book deleted successfully.');
      await fetchBooks();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="admin-page">
      <header className="catalog-header">
        <p className="eyebrow">LIBRARIAN WORKSPACE</p>
        <h1>Manage Books</h1>
        <p>Add, update and remove books from the library catalog.</p>
      </header>

      <section className="admin-form-section">
        <h2>{editingId ? 'Update Book' : 'Add a New Book'}</h2>

        <form className="admin-book-form" onSubmit={handleSubmit}>
          <label>
            Book title
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              maxLength={255}
              required
            />
          </label>

          <label>
            Author
            <input
              name="author"
              value={form.author}
              onChange={handleChange}
              maxLength={255}
              required
            />
          </label>

          <label>
            ISBN (optional)
            <input
              name="isbn"
              value={form.isbn}
              onChange={handleChange}
              maxLength={20}
            />
          </label>

          <label>
            Total copies
            <input
              name="totalCopies"
              type="number"
              min="0"
              max="100000"
              value={form.totalCopies}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Genre
            <select
              name="genreId"
              value={form.genreId}
              onChange={handleChange}
              required
            >
              <option value="">Select a genre</option>
              {genres.map((genre) => (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              ))}
            </select>
          </label>

          <div className="admin-form-actions">
            <button type="submit">
              {editingId ? 'Save Changes' : 'Add Book'}
            </button>

            {editingId && (
              <button type="button" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      <section className="admin-books-section">
        <h2>Library Books</h2>

        {loading ? (
          <p>Loading books...</p>
        ) : books.length === 0 ? (
          <p>No books found on this page.</p>
        ) : (
          <div className="admin-books-list">
            {books.map((book) => (
              <article className="admin-book-item" key={book.id}>
                <div>
                  <h3>{book.title}</h3>
                  <p>By {book.author}</p>
                  <p>
                    {book.genre?.name || 'Uncategorized'} ·{' '}
                    {book.totalCopies} copies
                  </p>
                  {book.isbn && <p>ISBN: {book.isbn}</p>}
                </div>

                <div className="admin-book-actions">
                  <button
                    type="button"
                    onClick={() => handleEdit(book)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(book)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {pagination && pagination.totalPages > 1 && (
          <div className="admin-pagination">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((current) => current - 1)}
            >
              Previous
            </button>

            <span>
              Page {pagination.page} of {pagination.totalPages}
            </span>

            <button
              type="button"
              disabled={page >= pagination.totalPages}
              onClick={() => setPage((current) => current + 1)}
            >
              Next
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default AdminBooks;

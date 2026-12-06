
import { useCallback, useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

const statuses = ['PENDING', 'CONFIRMED', 'CANCELLED'];

function formatDate(value) {
  if (!value) return 'Not set';

  return new Date(value).toLocaleString([], {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState('PENDING');

  const token = localStorage.getItem('access_token');

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/bookings`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || 'Could not load bookings.',
        );
      }

      setBookings(Array.isArray(result) ? result : result.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  function startEditing(booking) {
    setEditingId(booking.id);
    setStatus(booking.status);
    setMessage('');
    setError('');
  }

  function cancelEditing() {
    setEditingId(null);
    setStatus('PENDING');
  }

  async function saveStatus(bookingId) {
    setError('');
    setMessage('');

    try {
      const response = await fetch(
        `${API_URL}/bookings/${bookingId}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || 'Could not update booking status.',
        );
      }

      setMessage('Booking status updated successfully.');
      cancelEditing();
      await fetchBookings();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="admin-page">
      <header className="catalog-header">
        <p className="eyebrow">LIBRARIAN WORKSPACE</p>
        <h1>Space Bookings</h1>
        <p>Review reservations and manage booking statuses.</p>
      </header>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      <section className="admin-books-section">
        <h2>All Space Bookings</h2>

        {loading ? (
          <p>Loading bookings...</p>
        ) : bookings.length === 0 ? (
          <p>No space bookings have been submitted yet.</p>
        ) : (
          <div className="admin-books-list">
            {bookings.map((booking) => (
              <article className="admin-book-item" key={booking.id}>
                <div className="booking-details">
                  <h3>{booking.space?.name || 'Unknown space'}</h3>

                  <p>
                    Patron: {booking.user?.name || 'Unknown'}
                    {' '}({booking.user?.email || 'No email'})
                  </p>

                  <p>Start: {formatDate(booking.startTime)}</p>
                  <p>End: {formatDate(booking.endTime)}</p>
                  <p>Status: {booking.status}</p>
                  <p>Booking created: {formatDate(booking.createdAt)}</p>
                </div>

                <div className="booking-actions">
                  {editingId === booking.id ? (
                    <div className="booking-editor">
                      <label>
                        Booking status
                        <select
                          value={status}
                          onChange={(event) => setStatus(event.target.value)}
                        >
                          {statuses.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </label>

                      <button
                        type="button"
                        onClick={() => saveStatus(booking.id)}
                      >
                        Save Changes
                      </button>

                      <button type="button" onClick={cancelEditing}>
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => startEditing(booking)}
                    >
                      Update Booking
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        <button
          type="button"
          className="refresh-bookings-button"
          onClick={fetchBookings}
          disabled={loading}
        >
          Refresh Bookings
        </button>
      </section>
    </main>
  );
}

export default AdminBookings;

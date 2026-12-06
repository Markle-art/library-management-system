
import { useCallback, useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

const statuses = [
  'PENDING',
  'APPROVED',
  'REJECTED',
  'BORROWED',
  'RETURNED',
];

function formatDate(value) {
  if (!value) return 'Not set';

  return new Date(value).toLocaleDateString();
}

function AdminBorrowRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState('PENDING');
  const [dueDate, setDueDate] = useState('');

  const token = localStorage.getItem('access_token');

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/borrow-requests`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || 'Could not load borrow requests.',
        );
      }

      setRequests(Array.isArray(result) ? result : result.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  function startEditing(request) {
    setEditingId(request.id);
    setStatus(request.status);
    setDueDate(
      request.dueDate
        ? new Date(request.dueDate).toISOString().slice(0, 10)
        : '',
    );
    setMessage('');
    setError('');
  }

  function cancelEditing() {
    setEditingId(null);
    setDueDate('');
    setStatus('PENDING');
  }

  async function saveStatus(requestId) {
    setError('');
    setMessage('');

    const payload = { status };

    if (dueDate) {
      payload.dueDate = new Date(
        `${dueDate}T23:59:59`,
      ).toISOString();
    }

    try {
      const response = await fetch(
        `${API_URL}/borrow-requests/${requestId}/status`,
        {
          method: 'PATCH',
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
          result.message || 'Could not update the request.',
        );
      }

      setMessage('Borrow request updated successfully.');
      cancelEditing();
      await fetchRequests();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="admin-page">
      <header className="catalog-header">
        <p className="eyebrow">LIBRARIAN WORKSPACE</p>
        <h1>Borrow Requests</h1>
        <p>Review patron requests and manage borrowing status.</p>
      </header>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      <section className="admin-books-section">
        <h2>All Borrow Requests</h2>

        {loading ? (
          <p>Loading borrow requests...</p>
        ) : requests.length === 0 ? (
          <p>No borrow requests have been submitted yet.</p>
        ) : (
          <div className="admin-books-list">
            {requests.map((request) => (
              <article className="admin-book-item" key={request.id}>
                <div className="borrow-request-details">
                  <h3>{request.book?.title || 'Unknown book'}</h3>

                  <p>
                    Patron: {request.user?.name || 'Unknown'} (
                    {request.user?.email || 'No email'})
                  </p>

                  <p>Request date: {formatDate(request.requestedAt)}</p>
                  <p>Status: {request.status}</p>
                  <p>Due date: {formatDate(request.dueDate)}</p>
                  <p>Returned: {formatDate(request.returnedAt)}</p>
                  <p>
                    Fine: KSh{' '}
                    {Number(request.fineAmount || 0).toFixed(2)}
                  </p>
                </div>

                <div className="borrow-request-actions">
                  {editingId === request.id ? (
                    <div className="borrow-request-editor">
                      <label>
                        Status
                        <select
                          value={status}
                          onChange={(event) =>
                            setStatus(event.target.value)
                          }
                        >
                          {statuses.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label>
                        Due date
                        <input
                          type="date"
                          value={dueDate}
                          onChange={(event) =>
                            setDueDate(event.target.value)
                          }
                        />
                      </label>

                      <button
                        type="button"
                        onClick={() => saveStatus(request.id)}
                      >
                        Save Changes
                      </button>

                      <button
                        type="button"
                        onClick={cancelEditing}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => startEditing(request)}
                    >
                      Update Request
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        <button
          type="button"
          className="refresh-requests-button"
          onClick={fetchRequests}
          disabled={loading}
        >
          Refresh Requests
        </button>
      </section>
    </main>
  );
}

export default AdminBorrowRequests;

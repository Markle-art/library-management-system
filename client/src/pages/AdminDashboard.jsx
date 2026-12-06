
import { Link } from 'react-router-dom';

function AdminDashboard() {
  return (
    <main className="admin-page">
      <header className="catalog-header">
        <p className="eyebrow">LIBRARIAN WORKSPACE</p>
        <h1>Admin Dashboard</h1>
        <p>Manage the library's books, borrow requests and bookings.</p>
      </header>

      <section className="admin-grid">
        <article className="admin-card">
          <h2>Manage Books</h2>
          <p>Add, update and remove books from the catalog.</p>
          <Link to="/admin/books">Manage Books</Link>
        </article>

        <article className="admin-card">
          <h2>Borrow Requests</h2>
          <p>Review requests and update their status.</p>
          <Link to="/admin/borrow-requests">View Requests</Link>
        </article>

        <article className="admin-card">
          <h2>Space Bookings</h2>
          <p>View and monitor library space bookings.</p>
          <Link to="/admin/bookings">View Bookings</Link>
        </article>
      </section>
    </main>
  );
}

export default AdminDashboard;

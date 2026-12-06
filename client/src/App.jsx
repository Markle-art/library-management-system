import ReadingListPage from './pages/ReadingListPage';
import { Routes, Route } from 'react-router-dom';
import { ReadingListProvider } from './context/ReadingListContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/HomePage';
import BookDetail from './pages/BookDetail';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SpaceBookingPage from './pages/SpaceBookingPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminBookings from './pages/AdminBookings';
import './App.css';
import AdminBooks from './pages/AdminBooks';
import AdminBorrowRequests from './pages/AdminBorrowRequests';
function App() {
  return (
    <ReadingListProvider>
      <Navbar />

      <Routes>
        <Route
  path="/admin/borrow-requests"
  element={
    <ProtectedRoute requiredRole="LIBRARIAN">
      <AdminBorrowRequests />
    </ProtectedRoute>
  }
/>
        <Route path="/" element={<HomePage />} />
        <Route path="/books/:id" element={<BookDetail />} />
        <Route path="/reading-list" element={<ReadingListPage />} />
        <Route
  path="/admin/books"
  element={
    <ProtectedRoute requiredRole="LIBRARIAN">
      <AdminBooks />
    </ProtectedRoute>
  }
/>
     <Route
  path="/admin"
  element={
    <ProtectedRoute requiredRole="LIBRARIAN">
      <AdminDashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin/bookings"
  element={
    <ProtectedRoute requiredRole="LIBRARIAN">
      <AdminBookings />
    </ProtectedRoute>
  }
/>

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/booking"
          element={
            <ProtectedRoute>
              <SpaceBookingPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </ReadingListProvider>
  );
}

export default App;
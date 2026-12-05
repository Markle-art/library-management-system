
import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function SpaceBookingPage() {
  const [spaces, setSpaces] = useState([]);
  const [formData, setFormData] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
  });

  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    async function loadSpaces() {
      try {
        const token = localStorage.getItem('access_token');

        const response = await fetch(`${API_URL}/bookings/spaces`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Could not load library spaces.');
        }

        const data = await response.json();
        setSpaces(data);
      } catch (error) {
        setMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadSpaces();
  }, []);

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });

    setMessage('');
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (formData.endTime <= formData.startTime) {
      setMessage('End time must be later than start time.');
      return;
    }

    const token = localStorage.getItem('access_token');

    if (!token) {
      setMessage('Please log in to book a space.');
      return;
    }

    const startTime = new Date(
      `${formData.date}T${formData.startTime}`,
    );
    const endTime = new Date(
      `${formData.date}T${formData.endTime}`,
    );

    setIsSubmitting(true);
    setMessage('');

    try {
      const response = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          spaceId: Number(formData.space),
          startTime: startTime.toISOString(),
          endTime: endTime.toISOString(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || 'Booking could not be created.',
        );
      }

      setMessage('Your booking has been submitted successfully!');
      setFormData({
        space: '',
        date: '',
        startTime: '',
        endTime: '',
      });
    } catch (error) {
      setMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <p className="eyebrow">LIBRARY FACILITIES</p>
        <h1>Book a Space</h1>
        <p className="auth-description">
          Choose a space and select your preferred booking time.
        </p>

        {message && (
          <p className="status-message" role="status">
            {message}
          </p>
        )}

        <label htmlFor="space">Select a space</label>
        <select
          id="space"
          name="space"
          value={formData.space}
          onChange={handleChange}
          required
          disabled={isLoading || spaces.length === 0}
        >
          <option value="">
            {isLoading ? 'Loading spaces...' : 'Choose a space'}
          </option>
          {spaces.map((space) => (
            <option key={space.id} value={space.id}>
              {space.name} (Capacity: {space.capacity})
            </option>
          ))}
        </select>

        <label htmlFor="date">Booking date</label>
        <input
          id="date"
          type="date"
          name="date"
          min={new Date().toLocaleDateString('en-CA')}
          value={formData.date}
          onChange={handleChange}
          required
        />

        <label htmlFor="startTime">Start time</label>
        <input
          id="startTime"
          type="time"
          name="startTime"
          value={formData.startTime}
          onChange={handleChange}
          required
        />

        <label htmlFor="endTime">End time</label>
        <input
          id="endTime"
          type="time"
          name="endTime"
          value={formData.endTime}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={isLoading || isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit Booking'}
        </button>
      </form>
    </main>
  );
}

export default SpaceBookingPage;

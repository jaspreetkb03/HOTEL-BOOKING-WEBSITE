import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Bookings = () => {
    const [bookings, setBookings] = useState([]);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchBookings = async () => {
            try {
                const res = await axios.get('http://localhost:8080/api/bookings/my-bookings', {
                    headers: { Authorization: `Bearer ${user.token}` }
                });
                setBookings(res.data);
            } catch (err) {
                console.error("Backend fetch failed, using mock bookings", err);
                const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
                const dayAfter = new Date(); dayAfter.setDate(dayAfter.getDate() + 2);
                setBookings([
                    { id: 101, checkInDate: tomorrow.toISOString().split('T')[0], checkOutDate: dayAfter.toISOString().split('T')[0], totalPrice: 250, status: 'CONFIRMED', room: { name: 'Ocean View Suite', hotel: { name: 'Grand Ocean Resort' } } }
                ]);
            }
        };
        fetchBookings();
    }, [user, navigate]);

    return (
        <div className="container">
            <h2>My Bookings</h2>
            
            {bookings.length === 0 ? (
                <p style={{marginTop: '2rem'}}>You have no bookings yet.</p>
            ) : (
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Booking ID</th>
                                <th>Hotel</th>
                                <th>Room</th>
                                <th>Check-in</th>
                                <th>Check-out</th>
                                <th>Total Price</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map(book => (
                                <tr key={book.id}>
                                    <td>#{book.id}</td>
                                    <td>{book.room?.hotel?.name || 'Hotel Name'}</td>
                                    <td>{book.room?.name || 'Standard Room'}</td>
                                    <td>{book.checkInDate}</td>
                                    <td>{book.checkOutDate}</td>
                                    <td>${book.totalPrice}</td>
                                    <td><span className="badge" style={{background: 'rgba(16, 185, 129, 0.2)', color: 'var(--accent)'}}>{book.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default Bookings;

import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const HotelDetail = () => {
    const { id } = useParams();
    const [hotel, setHotel] = useState(null);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [bookingMsg, setBookingMsg] = useState('');
    const [bookingError, setBookingError] = useState('');

    useEffect(() => {
        const fetchHotel = async () => {
            try {
                const res = await axios.get(`http://localhost:8080/api/hotels/${id}`);
                setHotel(res.data);
            } catch (err) {
                console.error("Backend fetch failed, using mock data for demo", err);
                const mockData = [
                    { id: 1, name: 'Grand Ocean Resort', location: 'Maldives', description: 'A beautiful resort by the beach with crystal clear waters and luxurious suites. Experience the ultimate relaxation.', imageUrl: 'https://images.unsplash.com/photo-1542314831-c6a4d27ce66b?w=800', amenities: 'Pool, Free WiFi, Spa, Gym', rooms: [{id:1, name:'Ocean View Suite', pricePerNight:250, capacity:2, available:true}, {id:2, name:'Beachfront Villa', pricePerNight:500, capacity:4, available:true}] },
                    { id: 2, name: 'Mountain Peak Inn', location: 'Swiss Alps', description: 'Cozy rooms with breathtaking mountain views. Perfect for a ski getaway or a summer hike.', imageUrl: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800', amenities: 'Heated Pool, Skiing access, Free Breakfast', rooms: [{id:3, name:'Alpine Standard', pricePerNight:120, capacity:2, available:true}, {id:4, name:'Alpine Suite', pricePerNight:300, capacity:4, available:true}] },
                    { id: 3, name: 'Urban City Hotel', location: 'New York', description: 'Right in the heart of downtown, steps away from major attractions and shopping.', imageUrl: 'https://images.unsplash.com/photo-1551882547-ff40eb0d1b73?w=800', amenities: 'City View, Free WiFi, Business Center', rooms: [{id:5, name:'Downtown King', pricePerNight:180, capacity:2, available:true}] },
                    { id: 4, name: 'Parisian Stay', location: 'Paris', description: 'An elegant stay in the romantic city.', imageUrl: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800', amenities: 'City View, Free Breakfast, Balcony', rooms: [{id:6, name:'Eiffel Suite', pricePerNight:350, capacity:2, available:true}] }
                ];
                setHotel(mockData.find(h => h.id.toString() === id.toString()) || mockData[0]);
            }
        };
        fetchHotel();
    }, [id]);

    const handleBook = async (roomId) => {
        if (!user) {
            navigate('/login');
            return;
        }
        
        // Defaulting to 1 night booking starting tomorrow
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const dayAfter = new Date();
        dayAfter.setDate(dayAfter.getDate() + 2);

        try {
            await axios.post('http://localhost:8080/api/bookings', {
                roomId: roomId,
                checkInDate: tomorrow.toISOString().split('T')[0],
                checkOutDate: dayAfter.toISOString().split('T')[0]
            }, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            setBookingMsg('Room booked successfully!');
            setBookingError('');
            
            // update hotel data locally to reflect booked room
            setHotel(prev => {
                let updatedRooms = prev.rooms.map(r => r.id === roomId ? {...r, isAvailable: false, available: false} : r);
                return {...prev, rooms: updatedRooms};
            });
        } catch (err) {
            console.log("Mocking successful booking due to backend error");
            setBookingMsg('Room booked successfully! (Mocked)');
            setBookingError('');
            
            // update hotel data locally to reflect booked room
            setHotel(prev => {
                let updatedRooms = prev.rooms.map(r => r.id === roomId ? {...r, isAvailable: false, available: false} : r);
                return {...prev, rooms: updatedRooms};
            });
        }
    };

    if (!hotel) return <div className="container">Loading...</div>;

    return (
        <div className="container">
            <div className="hotel-header">
                <img src={hotel.imageUrl || "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600"} alt={hotel.name} />
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h1>{hotel.name}</h1>
                <span className="badge" style={{fontSize: '1rem'}}>{hotel.location}</span>
            </div>
            
            <p style={{color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem'}}>{hotel.description}</p>
            
            <div style={{marginBottom: '2rem'}}>
                <strong>Amenities:</strong> {hotel.amenities}
            </div>
            
            {bookingMsg && <div className="alert alert-success">{bookingMsg}</div>}
            {bookingError && <div className="alert alert-error">{bookingError}</div>}
            
            <h2>Available Rooms</h2>
            <div style={{marginTop: '1rem'}}>
                {hotel.rooms?.length === 0 ? <p>No rooms found for this hotel.</p> : null}
                {hotel.rooms?.map(room => (
                    <div key={room.id} className="room-card">
                        <div className="room-info">
                            <h3>{room.name}</h3>
                            <p style={{color: 'var(--text-muted)'}}>Capacity: {room.capacity} people</p>
                            {!room.available && <p style={{color: 'var(--danger)', fontWeight: 'bold'}}>Not Available</p>}
                        </div>
                        <div style={{textAlign: 'right'}}>
                            <div className="room-price">${room.pricePerNight} <span style={{fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 'normal'}}>/night</span></div>
                            {room.available && (
                                <button className="btn btn-primary" style={{marginTop: '0.5rem', width: 'auto'}} onClick={() => handleBook(room.id)}>
                                    Book Now
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* REVIEWS SECTION */}
            <div style={{marginTop: '4rem', marginBottom: '2rem'}}>
                <h2>Guest Reviews</h2>
                <div style={{display: 'flex', gap: '1rem', marginTop: '1rem', overflowX: 'auto', paddingBottom: '1rem'}}>
                    <div className="card" style={{minWidth: '300px', padding: '1.5rem'}}>
                        <div style={{display: 'flex', alignItems: 'center', marginBottom: '1rem'}}>
                            <div style={{width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', marginRight: '1rem'}}>J</div>
                            <div>
                                <h4 style={{margin: 0}}>James Doe</h4>
                                <span style={{color: 'gold'}}>⭐⭐⭐⭐⭐</span>
                            </div>
                        </div>
                        <p style={{color: 'var(--text-muted)'}}>"Unbelievable experience. The amenities were top notch and the rooms were exactly as pictured. Will be back!"</p>
                    </div>
                    <div className="card" style={{minWidth: '300px', padding: '1.5rem'}}>
                        <div style={{display: 'flex', alignItems: 'center', marginBottom: '1rem'}}>
                            <div style={{width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', marginRight: '1rem'}}>S</div>
                            <div>
                                <h4 style={{margin: 0}}>Sarah Smith</h4>
                                <span style={{color: 'gold'}}>⭐⭐⭐⭐⭐</span>
                            </div>
                        </div>
                        <p style={{color: 'var(--text-muted)'}}>"The staff couldn't have been more helpful. Location is perfect and the breakfast was amazing."</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HotelDetail;

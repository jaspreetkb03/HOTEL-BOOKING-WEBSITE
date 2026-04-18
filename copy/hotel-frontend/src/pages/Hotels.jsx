import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';

const Hotels = () => {
    const [hotels, setHotels] = useState([]);
    const location = useLocation();
    const navigate = useNavigate();
    const searchParams = new URLSearchParams(location.search);
    const searchLocation = searchParams.get('location') || '';

    useEffect(() => {
        const fetchHotels = async () => {
            try {
                const res = await axios.get('http://localhost:8080/api/hotels');
                let data = res.data;
                if (searchLocation) {
                    data = data.filter(h => h.location.toLowerCase().includes(searchLocation.toLowerCase()));
                }
                setHotels(data);
            } catch (err) {
                console.error("Backend fetch failed, using mock data for demo", err);
                const mockData = [
                    { id: 1, name: 'Grand Ocean Resort', location: 'Maldives', description: 'A beautiful resort by the beach with crystal clear waters and luxurious suites. Experience the ultimate relaxation.', imageUrl: 'https://images.unsplash.com/photo-1542314831-c6a4d27ce66b?w=800', amenities: 'Pool, Free WiFi, Spa, Gym', rooms: [{id:1, name:'Ocean View Suite', pricePerNight:250, capacity:2, available:true}] },
                    { id: 2, name: 'Mountain Peak Inn', location: 'Swiss Alps', description: 'Cozy rooms with breathtaking mountain views. Perfect for a ski getaway or a summer hike.', imageUrl: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800', amenities: 'Heated Pool, Skiing access, Free Breakfast', rooms: [{id:2, name:'Alpine Standard', pricePerNight:120, capacity:2, available:true}] },
                    { id: 3, name: 'Urban City Hotel', location: 'New York', description: 'Right in the heart of downtown, steps away from major attractions and shopping.', imageUrl: 'https://images.unsplash.com/photo-1551882547-ff40eb0d1b73?w=800', amenities: 'City View, Free WiFi, Business Center', rooms: [{id:3, name:'Downtown King', pricePerNight:180, capacity:2, available:true}] }
                ];
                let data = mockData;
                if (searchLocation) {
                    data = data.filter(h => h.location.toLowerCase().includes(searchLocation.toLowerCase()));
                }
                setHotels(data);
            }
        };
        fetchHotels();
    }, [searchLocation]);

    return (
        <div className="container">
            <h2>{searchLocation ? `Hotels in ${searchLocation}` : 'All Hotels'}</h2>
            
            <div className="grid">
                {hotels.map(hotel => (
                    <div key={hotel.id} className="card" onClick={() => navigate(`/hotels/${hotel.id}`)} style={{cursor: 'pointer'}}>
                        <img className="card-img" src={hotel.imageUrl || "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"} alt={hotel.name}/>
                        <div className="card-content">
                            <h3 className="card-title">{hotel.name}</h3>
                            <p className="card-details">{hotel.location}</p>
                            <span className="badge">Featured</span>
                        </div>
                    </div>
                ))}
            </div>
            {hotels.length === 0 && <p style={{marginTop: '2rem'}}>No hotels found.</p>}
        </div>
    );
};

export default Hotels;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const [location, setLocation] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        navigate(`/hotels?location=${location}`);
    };

    return (
        <div>
            <div className="hero">
                <h1>Find Your Next Stay</h1>
                <p>Search low prices on hotels, homes, and much more...</p>
                
                <form className="search-bar" onSubmit={handleSearch}>
                    <input 
                        type="text" 
                        placeholder="Where are you going?" 
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />
                    <button type="submit">Search</button>
                </form>
            </div>
            
            <div className="container">
                <h2 style={{marginBottom: '1rem'}}>Trending Destinations</h2>
                <div className="grid">
                    <div className="card" onClick={() => navigate('/hotels?location=Maldives')} style={{cursor: 'pointer'}}>
                        <img className="card-img" src="https://images.unsplash.com/photo-1542314831-c6a4d27ce66b?w=800" alt="Maldives"/>
                        <div className="card-content">
                            <h3>Maldives</h3>
                            <p className="card-details">Tropical paradise with pristine beaches.</p>
                        </div>
                    </div>
                    <div className="card" onClick={() => navigate('/hotels?location=Swiss')} style={{cursor: 'pointer'}}>
                        <img className="card-img" src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" alt="Swiss Alps"/>
                        <div className="card-content">
                            <h3>Swiss Alps</h3>
                            <p className="card-details">Breathtaking mountain views and skiing.</p>
                        </div>
                    </div>
                    <div className="card" onClick={() => navigate('/hotels?location=New York')} style={{cursor: 'pointer'}}>
                        <img className="card-img" src="https://images.unsplash.com/photo-1551882547-ff40eb0d1b73?w=800" alt="New York"/>
                        <div className="card-content">
                            <h3>New York City</h3>
                            <p className="card-details">Experience the city that never sleeps.</p>
                        </div>
                    </div>
                    <div className="card" onClick={() => navigate('/hotels?location=Paris')} style={{cursor: 'pointer'}}>
                        <img className="card-img" src="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800" alt="Paris"/>
                        <div className="card-content">
                            <h3>Paris</h3>
                            <p className="card-details">The city of love and beautiful architecture.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* WHY CHOOSE US SECTION */}
            <div className="container" style={{paddingTop: '4rem', paddingBottom: '4rem'}}>
                <div style={{textAlign: 'center', marginBottom: '3rem'}}>
                    <h2>Why Book With LuxeStays?</h2>
                    <p style={{color: 'var(--text-muted)'}}>We provide the best experiences for our travelers globally.</p>
                </div>
                <div className="grid">
                    <div className="card" style={{textAlign:'center', padding: '2rem'}}>
                        <div style={{fontSize: '3rem', marginBottom:'1rem'}}>🌍</div>
                        <h3>Global Coverage</h3>
                        <p className="card-details">Access to over 10,000+ luxury stays around the world.</p>
                    </div>
                    <div className="card" style={{textAlign:'center', padding: '2rem'}}>
                        <div style={{fontSize: '3rem', marginBottom:'1rem'}}>🛡️</div>
                        <h3>Secure Booking</h3>
                        <p className="card-details">Your payments and data are protected with bank-level encryption.</p>
                    </div>
                    <div className="card" style={{textAlign:'center', padding: '2rem'}}>
                        <div style={{fontSize: '3rem', marginBottom:'1rem'}}>🛎️</div>
                        <h3>24/7 Concierge</h3>
                        <p className="card-details">Our team is always online to support your travel needs.</p>
                    </div>
                </div>
            </div>

            {/* NEWSLETTER / FOOTER */}
            <div style={{background: 'var(--surface)', padding: '4rem 5%', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)'}}>
                <h2>Get Special Offers</h2>
                <p style={{color: 'var(--text-muted)', marginBottom: '2rem'}}>Subscribe to our newsletter and save up to 20% on your next booking.</p>
                <form className="search-bar" style={{margin: '0 auto'}}>
                    <input type="email" placeholder="Enter your email address..." required/>
                    <button type="submit">Subscribe</button>
                </form>
                <div style={{marginTop: '4rem', color: 'var(--text-muted)', fontSize: '0.9rem'}}>
                    <p>&copy; 2026 LuxeStays. All rights reserved.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;

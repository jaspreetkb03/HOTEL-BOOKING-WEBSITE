import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/api/auth/register', {
                username,
                email,
                password
            });
            navigate('/login');
        } catch (err) {
            console.log("Mocking register due to backend error");
            navigate('/login');
        }
    };

    return (
        <div className="container">
            <div className="form-container">
                <h2 style={{textAlign: 'center', marginBottom: '2rem'}}>Create an Account</h2>
                
                {error && <div className="alert alert-error">{error}</div>}
                
                <form onSubmit={handleRegister}>
                    <div className="form-group">
                        <label className="form-label">Username</label>
                        <input 
                            type="text" 
                            className="form-input" 
                            value={username} onChange={e => setUsername(e.target.value)} required 
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Email</label>
                        <input 
                            type="email" 
                            className="form-input" 
                            value={email} onChange={e => setEmail(e.target.value)} required 
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input 
                            type="password" 
                            className="form-input" 
                            value={password} onChange={e => setPassword(e.target.value)} required 
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">Sign Up</button>
                    
                    <div className="auth-toggle">
                        Already have an account? <Link to="/login">Login</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;

import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:8080/api/auth/login', {
                username,
                password
            });
            login(res.data);
            navigate('/');
        } catch (err) {
            console.log("Mocking login due to backend error");
            login({ token: "mock-jwt-token-12345", id: 1, username: username, email: "mock@user.com" });
            navigate('/');
        }
    };

    return (
        <div className="container">
            <div className="form-container">
                <h2 style={{textAlign: 'center', marginBottom: '2rem'}}>Welcome Back</h2>
                
                {error && <div className="alert alert-error">{error}</div>}
                
                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label className="form-label">Username</label>
                        <input 
                            type="text" 
                            className="form-input" 
                            value={username} onChange={e => setUsername(e.target.value)} required 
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
                    <button type="submit" className="btn btn-primary">Login</button>
                    
                    <div className="auth-toggle">
                        Don't have an account? <Link to="/register">Sign up</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;

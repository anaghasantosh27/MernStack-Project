import React, {useState} from 'react';
import axios from 'axios';
import "./Register.css";

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [message, setMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("Registration data:", formData);
        console.log("Username:", formData.username);
        console.log("Email:", formData.email);
        console.log("Password:", formData.password);

        try {
            const res = await axios.post('http://localhost:5000/admin/Register', formData);
            setMessage('Registration successful!');
            setIsSuccess(true);
            setFormData({ username: '', email: '', password: '', confirmPassword: '' });
            console.log("Response from server:", res.data);
        } catch (error) {
            setMessage(error.response?.data?.message || 'An error occurred');
            setIsSuccess(false);
            console.error("Error during registration:", error);
        }
    };

    return (
        <div className="register-container">
            <form className='register-form' onSubmit={handleSubmit}>
                <h2>Admin Registration</h2>
                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />
                <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                />
                <button type="submit">Register</button>
                {message && <p className={isSuccess ? "success" : "error"}>{message}</p>}
            </form>
        </div>
    );
}

export default Register;
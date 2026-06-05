import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import bcrypt from 'bcryptjs';
import './Login.css';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password || !phone || !address) {
      toast.error('All fields are required.');
      setError('All fields are required.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];

    const userExists = users.some(u => u.email === email);
    if (userExists) {
      setError('User with this email already exists.');
      toast.error('User with this email already exists.');
      return;
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = { name, email, password: hashedPassword, phone, address };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        toast.success('Registration successful! Please log in.');
        navigate('/login');
    } catch (err) {
        console.error("Registration error:", err);
        toast.error("Something went wrong during registration.");
        setError("Registration failed.");
    }
  };

  return (
    <div className='flex items-center justify-center min-h-screen px-4' style={{ backgroundImage: "url('/src/assets/Login_bg_new.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className='p-8 rounded-lg shadow-lg w-full max-w-md' style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)', backdropFilter: 'blur(10px)', border: '0.5px solid white' }}>



        <h2 className='text-3xl font-bold text-center mb-6 text-white'>Register</h2>
        <form onSubmit={handleRegister} className='space-y-4'>
          <div>
            <label htmlFor='name' className='block text-lg font-medium text-white'>Name:</label>
            <input
              type='text'
              id='name'
              placeholder='Enter your name'
              className='mt-1 block w-full px-4 py-2 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 text-lg bg-transparent text-white placeholder-gray-300'
              style={{ border: '0.5px solid white' }}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor='email' className='block text-lg font-medium text-white'>Email:</label>
            <input
              type='email'
              id='email'
              placeholder='example@gmail.com'
              className='mt-1 block w-full px-4 py-2 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 text-lg bg-transparent text-white placeholder-gray-300'
              style={{ border: '0.5px solid white' }}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor='password' className='block text-lg font-medium text-white'>Password:</label>
            <div className='relative'>
              <input
                type={showPassword ? 'text' : 'password'}
                id='password'
                className='password-input mt-1 block w-full px-4 py-2 pr-12 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 text-lg bg-transparent text-white placeholder-gray-300'
                style={{ border: '0.5px solid white' }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type='button'
                onClick={() => setShowPassword(!showPassword)}
                className='absolute right-3 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300'
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
          <div>
            <label htmlFor='phone' className='block text-lg font-medium text-white'>Phone Number:</label>
            <input
              type='tel'
              id='phone'
              placeholder='Enter phone number'
              className='mt-1 block w-full px-4 py-2 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 text-lg bg-transparent text-white placeholder-gray-300'
              style={{ border: '0.5px solid white' }}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor='address' className='block text-lg font-medium text-white'>Address:</label>
            <input
              type='text'
              id='address'
              placeholder='Enter your address'
              className='mt-1 block w-full px-4 py-2 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 text-lg bg-transparent text-white placeholder-gray-300'
              style={{ border: '0.5px solid white' }}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>
          {error && <p className='text-red-500 text-sm'>{error}</p>}
          <button
            type='submit'
            className='w-full bg-orange-800 text-white py-2 px-4 rounded-md hover:bg-orange-900 transition-colors duration-300 text-lg font-semibold'
          >
            Register
          </button>
        </form>
        <div className='mt-6 text-center text-lg'>
          <p className='text-white'>Already have an account? <NavLink to='/login' className='text-white hover:underline font-medium'>Login</NavLink></p>
        </div>
      </div>
    </div>

  );
};

export default Register;

import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import bcrypt from 'bcryptjs';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [showPasswordFields, setShowPasswordFields] = useState(false);
  const navigate = useNavigate();

  const handleForgotPassword = (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (!email) {
      setError('Please enter your email address.');
      toast.error('Please enter your email address.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userExists = users.some(u => u.email === email);

    if (userExists) {
      setMessage('Please enter your new password.');
      setShowPasswordFields(true);
    } else {
      setError('No account found with that email address.');
      toast.error('No account found with that email address.');
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (!newPassword || !confirmPassword) {
      setError('Please enter and confirm your new password.');
      toast.error('Please enter and confirm your new password.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New password and confirm password do not match.');
      toast.error('New password and confirm password do not match.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const updatedUsers = users.map(user => {
      if (user.email === email) {
        const hashedPassword = bcrypt.hashSync(newPassword, 10);
        return { ...user, password: hashedPassword };
      }
      return user;
    });

    localStorage.setItem('users', JSON.stringify(updatedUsers));
    toast.success('Your password has been reset successfully. Please log in.');
    navigate('/login');
  };

  return (
    <div className='flex items-center justify-center min-h-screen px-4' style={{ backgroundImage: "url('/src/assets/Login_bg_new.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className='p-8 rounded-lg shadow-lg w-full max-w-md' style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)', backdropFilter: 'blur(10px)', border: '0.5px solid white' }}>
        <h2 className='text-3xl font-bold text-center mb-6 text-white'>Forgot Password</h2>
        {!showPasswordFields ? (
          <form onSubmit={handleForgotPassword} className='space-y-4'>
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
            {message && <p className='text-green-500 text-sm mt-4'>{message}</p>}
            {error && <p className='text-red-500 text-sm mt-4'>{error}</p>}
            <button
              type='submit'
              className='w-full bg-orange-800 text-white py-2 px-4 rounded-md hover:bg-orange-900 transition-colors duration-300 text-lg font-semibold'
            >
              Check Email
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} className='space-y-4'>
            <div>
              <label htmlFor='newPassword' className='block text-lg font-medium text-white'>New Password:</label>
              <input
                type='password'
                id='newPassword'
                className='mt-1 block w-full px-4 py-2 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 text-lg bg-transparent text-white placeholder-gray-300'
                style={{ border: '0.5px solid white' }}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor='confirmPassword' className='block text-lg font-medium text-white'>Confirm New Password:</label>
              <input
                type='password'
                id='confirmPassword'
                className='mt-1 block w-full px-4 py-2 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 text-lg bg-transparent text-white placeholder-gray-300'
                style={{ border: '0.5px solid white' }}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            {message && <p className='text-green-500 text-sm mt-4'>{message}</p>}
            {error && <p className='text-red-500 text-sm mt-4'>{error}</p>}
            <button
              type='submit'
              disabled={!newPassword || !confirmPassword || newPassword !== confirmPassword}
              className={`w-full py-2 px-4 rounded-md transition-colors duration-300 text-lg font-semibold ${
                !newPassword || !confirmPassword || newPassword !== confirmPassword
                  ? 'bg-gray-400 cursor-not-allowed text-gray-200' 
                  : 'bg-orange-800 text-white hover:bg-orange-900'
              }`}
            >
              Set New Password
            </button>
          </form>
        )}
        <div className='mt-6 text-center text-lg'>
          <p><NavLink to='/login' className='text-white hover:underline font-medium'>Back to Login</NavLink></p>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default ForgotPassword;

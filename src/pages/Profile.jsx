import React, { useContext, useEffect, useState } from 'react';
import { StoreContext } from '../Context/StoreContext';
import { useNavigate } from 'react-router-dom';
import { FaUserCircle, FaBoxOpen, FaEdit, FaSave, FaTimes } from 'react-icons/fa';

const Profile = () => {
  const { orders, token, updateUserProfile } = useContext(StoreContext);
  const [user, setUser] = useState(null);
  const [activeSection, setActiveSection] = useState('profile'); // 'profile' or 'orders'
  const [isEditing, setIsEditing] = useState(false);
  
  // Edit Form State
  const [editFormData, setEditFormData] = useState({
      name: '',
      phone: '',
      address: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
        navigate('/login');
        return;
    }
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setEditFormData({
          name: parsedUser.name || '',
          phone: parsedUser.phone || '',
          address: parsedUser.address || ''
      });
    }
  }, [token, navigate]);

  // Listen for storage changes to update local state if needed (optional but good practice)
  useEffect(() => { 
      const handleStorageChange = () => {
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
             setUser(JSON.parse(storedUser));
        }
      }
      window.addEventListener('storage', handleStorageChange);
      return () => window.removeEventListener('storage', handleStorageChange);
  }, []);


  const handleEditClick = () => {
      setIsEditing(true);
      // Reset form data to current user data just in case
      setEditFormData({
          name: user.name || '',
          phone: user.phone || '',
          address: user.address || ''
      });
  };

  const handleCancelEdit = () => {
      setIsEditing(false);
  };

  const handleInputChange = (e) => {
      const { name, value } = e.target;
      setEditFormData(prev => ({
          ...prev,
          [name]: value
      }));
  };

  const handleUpdateProfile = () => {
      updateUserProfile(editFormData);
      setUser(prev => ({ ...prev, ...editFormData })); // Optimistic update
      setIsEditing(false);
      // Optionally show a toast here
  };


  if (!user) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  const myOrders = orders.filter(order => order.userId === user.email);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Navigation Buttons */}
        <div className="flex justify-center gap-6 mb-8">
            <button
                onClick={() => setActiveSection('profile')}
                className={`px-8 py-3 rounded-full text-lg font-bold transition-all duration-300 shadow-md transform hover:-translate-y-1 ${
                    activeSection === 'profile'
                        ? 'bg-orange-800 text-white ring-4 ring-orange-200'
                        : 'bg-white text-gray-700 hover:bg-orange-50'
                }`}
            >
                <div className="flex items-center gap-2">
                    <FaUserCircle className="text-xl" />
                    My Profile
                </div>
            </button>
            <button
                onClick={() => setActiveSection('orders')}
                className={`px-8 py-3 rounded-full text-lg font-bold transition-all duration-300 shadow-md transform hover:-translate-y-1 ${
                    activeSection === 'orders'
                        ? 'bg-orange-800 text-white ring-4 ring-orange-200'
                        : 'bg-white text-gray-700 hover:bg-orange-50'
                }`}
            >
                <div className="flex items-center gap-2">
                    <FaBoxOpen className="text-xl" />
                    My Orders
                </div>
            </button>
        </div>

        {/* Profile Card Section */}
        {activeSection === 'profile' && (
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden animate-fade-in-up">
                <div className="bg-orange-800 px-6 py-4 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                        <FaUserCircle /> My Profile
                    </h2>
                    {!isEditing && (
                        <button 
                            onClick={handleEditClick}
                            className="bg-white text-orange-800 px-4 py-2 rounded-lg font-bold shadow hover:bg-orange-50 transition-colors flex items-center gap-2"
                        >
                            <FaEdit /> Edit Profile
                        </button>
                    )}
                </div>
                
                <div className="p-8">
                    {isEditing ? (
                        // Edit Form
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="col-span-1 md:col-span-2 flex justify-end gap-3 mb-4">
                                  <button 
                                    onClick={handleCancelEdit}
                                    className="px-4 py-2 rounded-md bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition flex items-center gap-2"
                                  >
                                    <FaTimes /> Cancel
                                  </button>
                                  <button 
                                    onClick={handleUpdateProfile}
                                    className="px-4 py-2 rounded-md bg-orange-800 text-white font-semibold hover:bg-orange-900 transition flex items-center gap-2"
                                  >
                                    <FaSave /> Update
                                  </button>
                            </div>
                            
                           <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">Full Name</label>
                                <input 
                                    type="text" 
                                    name="name"
                                    value={editFormData.name}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">Email Address</label>
                                <input 
                                    type="email" 
                                    value={user.email} 
                                    disabled 
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
                                />
                                <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">Phone Number</label>
                                <input 
                                    type="tel" 
                                    name="phone"
                                    value={editFormData.phone}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-500 mb-1">Address</label>
                                <textarea 
                                    name="address"
                                    value={editFormData.address}
                                    onChange={handleInputChange}
                                    rows="3"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all resize-none"
                                />
                            </div>
                        </div>
                    ) : (
                        // Display Mode
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                            <div>
                                <label className="block text-sm font-medium text-gray-500">Full Name</label>
                                <p className="mt-1 text-xl font-semibold text-gray-900 border-b pb-2 border-gray-100">{user.name}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-500">Email Address</label>
                                <p className="mt-1 text-xl font-semibold text-gray-900 border-b pb-2 border-gray-100">{user.email}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-500">Phone Number</label>
                                <p className="mt-1 text-xl font-semibold text-gray-900 border-b pb-2 border-gray-100">{user.phone || 'N/A'}</p>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-500">Address</label>
                                <p className="mt-1 text-xl font-semibold text-gray-900 border-b pb-2 border-gray-100">{user.address || 'N/A'}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        )}

        {/* Order History Section */}
        {activeSection === 'orders' && (
            <div className="space-y-6 animate-fade-in-up">
                <div className="flex items-center justify-between">
                     <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <FaBoxOpen className="text-orange-800"/> Order History
                    </h2>
                    <span className="bg-orange-100 text-orange-800 text-sm font-bold px-3 py-1 rounded-full">
                        {myOrders.length} Orders
                    </span>
                </div>
               
                
                {myOrders.length === 0 ? (
                    <div className="bg-white rounded-xl shadow p-12 text-center text-gray-500 flex flex-col items-center gap-4">
                        <FaBoxOpen className="text-6xl text-gray-300" />
                        <div>
                             <p className="text-xl font-medium">No orders yet</p>
                             <p className="text-sm mt-1">When you place an order, it will appear here.</p>
                        </div>
                       
                    </div>
                ) : (
                    <div className="space-y-4">
                        {myOrders.map((order) => (
                            <div key={order.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow">
                                <div className="bg-orange-50 px-6 py-3 border-b border-orange-100 flex flex-wrap justify-between items-center gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Order Placed</p>
                                        <p className="font-medium text-gray-900">{order.date}</p>
                                    </div>
                                     <div>
                                        <p className="text-sm text-gray-500">Order ID</p>
                                        <p className="font-mono text-gray-900">#{order.id}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Total Amount</p>
                                        <p className="font-bold text-orange-800">Rs. {order.amount}</p>
                                    </div>
                                    <div>
                                         <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                                            {order.status}
                                         </span>
                                    </div>
                                </div>
                                
                                <div className="p-6">
                                    <ul className="divide-y divide-gray-100">
                                        {order.items.map((item, index) => (
                                            <li key={index} className="py-4 flex gap-4">
                                                <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                                                    <img 
                                                        src={item.image} 
                                                        alt={item.name} 
                                                        className="h-full w-full object-cover object-center"
                                                    />
                                                </div>
                                                <div className="flex flex-1 flex-col">
                                                    <div>
                                                        <div className="flex justify-between text-base font-medium text-gray-900">
                                                            <h3>{item.name}</h3>
                                                            <p className="ml-4">Rs. {item.price * item.quantity}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex flex-1 items-end justify-between text-sm">
                                                        <p className="text-gray-500">Qty {item.quantity}</p>
                                                        <p className="text-gray-500">Price per unit: Rs. {item.price}</p>
                                                    </div>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        )}

      </div>
    </div>
  );
};

export default Profile;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BsCheckCircleFill } from 'react-icons/bs';

const OrderSuccess = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-xl text-center">
                <div className="flex justify-center mb-6">
                    <BsCheckCircleFill className="text-green-500 text-6xl shadow-sm rounded-full" />
                </div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Order Placed Successfully!</h1>
                <p className="text-gray-500 mb-8">Thank you for shopping with Handicraft. Your order will be delivered soon.</p>
                
                <button 
                    onClick={() => navigate('/')} 
                    className="w-full bg-orange-800 text-white py-3 rounded-md font-semibold hover:bg-orange-900 transition-colors"
                >
                    Continue Shopping
                </button>
            </div>
        </div>
    );
};

export default OrderSuccess;

import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { StoreContext } from '../Context/StoreContext';

const Payment = () => {
  const { getTotalAmount, placeOrder } = useContext(StoreContext);
  const navigate = useNavigate();
  const totalAmount = getTotalAmount();
  const deliveryFee = totalAmount > 0 ? 50 : 0;
  const finalAmount = totalAmount + deliveryFee;

  const [currentUser, setCurrentUser] = useState(null);

  // Dummy form state
  const [formData, setFormData] = useState({
    mobile: '',
    name: '',
    upiId: ''
  });

  React.useEffect(() => {
      const user = JSON.parse(localStorage.getItem('currentUser'));
      if (user) {
          setCurrentUser(user);
          setFormData({
              mobile: user.phone || '',
              name: user.name || '',
              upiId: user.email ? `${user.email.split('@')[0]}@paytm` : ''
          });
      }
  }, []);

  const handlePayment = (e) => {
    e.preventDefault();
    // Simulate payment processing
    setTimeout(() => {
      if (currentUser) {
          placeOrder({ ...formData, email: currentUser.email, address: currentUser.address }, finalAmount);
      } else {
          // Fallback if no user logged in (though flow suggests they are)
           placeOrder({ ...formData, email: 'guest@example.com' }, finalAmount);
      }
      navigate('/order-placed');
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-md w-full space-y-8 bg-white p-6 rounded-xl shadow-lg border border-gray-200">
        
        {/* Paytm-like Header */}
        <div className="flex items-center gap-3 border-b pb-4 mb-4">
          <div className="w-10 h-10 bg-blue-900 rounded text-sky-400 flex items-center justify-center text-xl font-bold italic">
            Pay
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Paytm Payment Gateway</h2>
            <p className="text-sm text-gray-500">Secure Payment for Handicraft</p>
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 flex justify-between items-center mb-6">
            <span className="text-blue-900 font-medium">Total Payable</span>
            <span className="text-2xl font-bold text-blue-900">Rs. {finalAmount}</span>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handlePayment}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div className="mb-4">
              <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
              <input
                id="mobile"
                name="mobile"
                type="tel"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-sky-500 focus:border-sky-500 focus:z-10 sm:text-sm"
                placeholder="Enter Mobile Number"
                value={formData.mobile}
                onChange={handleChange}
              />
            </div>
            <div className="mb-4">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Card / Bank Name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-sky-500 focus:border-sky-500 focus:z-10 sm:text-sm"
                placeholder="Name on Card"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
             <div className="mb-4">
              <label htmlFor="upiId" className="block text-sm font-medium text-gray-700 mb-1">UPI ID</label>
              <input
                id="upiId"
                name="upiId"
                type="text"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-sky-500 focus:border-sky-500 focus:z-10 sm:text-sm"
                placeholder="example@paytm"
                value={formData.upiId}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-sky-500 hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors shadow-md"
            >
              Pay Rs. {finalAmount}
            </button>
          </div>
        </form>
        
        <div className="flex justify-center mt-4">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Paytm_Logo_%28standalone%29.svg/2560px-Paytm_Logo_%28standalone%29.svg.png" alt="Paytm Secured" className="h-6 opacity-60" />
        </div>
      </div>
    </div>
  );
};

export default Payment;

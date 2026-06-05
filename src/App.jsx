import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Footer from "./Component/Footer";
import Header from "./Component/Header";
import About from "./pages/About";
import Contect from "./pages/Contect";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import SingleProduct from "./Component/SingleProduct";
import Login from './Component/Login';
import Register from './Component/Register';
import Payment from './pages/Payment';
import OrderSuccess from './pages/OrderSuccess';
import Profile from './pages/Profile';
import ForgotPassword from './Component/ForgotPassword';
import StoreContextProvider from "./Context/StoreContext"; // Import StoreContextProvider
import FlyToCartAnimation from "./Component/FlyToCartAnimation";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



const App = () => {
  return (
    <StoreContextProvider> {/* Wrap the entire application with StoreContextProvider */}
      <div>
        <FlyToCartAnimation />
        <Header />
        <div className="pt-11">
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/product" element={<Product />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/contect" element={<Contect />}></Route>
          <Route path="/cart" element={<Cart />}></Route>
          <Route path="/singleproduct/:id" element={<SingleProduct />}></Route>
          <Route path='/login' element={<Login/>}></Route>
          <Route path='/register' element={<Register/>}></Route>
          <Route path='/forgot-password' element={<ForgotPassword/>}></Route>
          <Route path='/payment' element={<Payment/>}></Route>
          <Route path='/order-placed' element={<OrderSuccess/>}></Route>
          <Route path='/profile' element={<Profile/>}></Route>
        </Routes>
        </div>
        <Footer />
        <ToastContainer 
          autoClose={1000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </div>


    </StoreContextProvider>
  );
};

export default App;

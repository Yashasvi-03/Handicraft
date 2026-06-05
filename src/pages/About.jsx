import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { StoreContext } from "../Context/StoreContext";

const About = () => {
  const { token } = useContext(StoreContext);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen py-10 px-4" style={{ backgroundImage: "url('/src/assets/Login_bg_new.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
    <div className="max-w-4xl mx-auto bg-white/30 shadow-2xl  p-4 rounded-md mt-10 mb-10" style={{ backdropFilter: 'blur(10px)' }}>
      <div className=" rounded-md mt-10 mb-10">
        <h1 className="text-4xl font-bold text-center text-orange-800">
          About HandiCraft
        </h1>
        <div>
          <p className="text-white font-sans mt-10 text-start font-semibold m-2 line-clamp-2">
            Welcome to{" "}
            <span className="text-orange-800 font-bold">HandiCraft</span>
            ,your one-stop destination for the latest and greatest in
            HandiCraft.It is made for the crate the handmade product to proivide
            you best vibe and design
          </p>
        </div>

        <div>
          <h1 className="font-bold text-xl mt-5  text-orange-800">
            Our Mission
          </h1>
          <p className="text-white font-sans   mt-5 text-start line-clamp-2 mb-5">
            To preserve and promote India's rich cultural heritage through
            traditional handicrafts, empowering artisans and providing unique,
            high-quality products.
          </p>
        </div>

        <div>
          <h1 className="text-xl text-orange-800 font-bold font-sans">
            Why Choose HandiCraft
          </h1>
          <ul className="p-4 text-white font-sans">
            <li className="list-disc">
              {" "}
              Unique and authentic products: Handicrafts offer one-of-a-kind,
              handmade items that reflect India's rich cultural diversity.{" "}
            </li>
            <li className="list-disc">
              {" "}
              Support local artisans: By choosing handicrafts, you're directly
              supporting local artisans and contributing to their livelihood.
            </li>
            <li className="list-disc">
              {" "}
              Eco-friendly and sustainable: Handicrafts often use natural,
              biodegradable materials and traditional techniques that minimize
              environmental impact.{" "}
            </li>
            <li className="list-disc">
              Preserving cultural heritage: Handicrafts help keep traditional
              skills and techniques alive, preserving India's cultural heritage
              for future generations.
            </li>
            <li className="list-disc">
              High-quality and durable: Handicrafts are often made with
              attention to detail and a focus on quality, ensuring durable and
              long-lasting products.
            </li>
          </ul>
        </div>

        <div>
          <h1 className="font-bold text-xl mt-5  text-orange-800">
            Our Vision
          </h1>
          <p className="text-white font-sans   mt-5 text-start line-clamp-2 mb-5">
            {" "}
            To become a leading platform for Indian handicrafts, showcasing the
            country's diverse artisanal talent and contributing to the country's
            economic growth.
          </p>
        </div>

        <div>
          <h1 className="text-orange-800 font-semibold text-2xl text-center mt-5">
            Joint HandiCraft Family
          </h1>
          <p className="text-white text-center  mt-4 font-sans">
            Whether you're tech enthusiast, a professional, or just looking for
            something cool and functional - HandiCraft has something for
            everyone.
          </p>
        </div>

        <div className="flex justify-center items-center mt-5 mb-5">
          <button
            onClick={(e) => {
              if (!token) {
                navigate("/login");
              } else {
                navigate("/product");
              }
            }}
            className="bg-orange-800 text-white px-3 py-3 pl-5 pr-5 rounded-2xl  hover:bg-orange-700  shadow-2xl  text-center "
          >
            Start Shopping
          </button>
        </div>
      </div>
    </div>
    </div>
  );
};

export default About;

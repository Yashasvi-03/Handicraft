import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay, A11y } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/autoplay'

import { hand_list } from '../assets/handicraft product/assets'

const Carousal = () => {
  return (
    <div className='relative w-full overflow-hidden'>
      <Swiper
        modules={[Navigation, Pagination, Autoplay, A11y]}
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        loop={true}
        // Responsive breakpoints
        breakpoints={{
          640: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 1,
          },
          1024: {
            slidesPerView: 1,
          },
        }}
        className='mySwiper h-auto md:h-[550px] pb-10 md:pb-0' // Changed height to auto for mobile and added padding bottom
      >
        {hand_list.map((item, i) => (
          <SwiperSlide key={i}>
            <div className='relative w-full h-full flex flex-col md:flex-row items-center justify-center bg-gradient-to-r from-[#0f0c29] via-[#202b63] to-[#24243e] p-4 py-8 md:py-4'>
              <div className='w-full md:w-1/2 flex justify-center items-center p-2 md:pl-8'> {/* Removed pl-8 on mobile */}
                <img src={item.image} loading='lazy' alt={item.name} className='h-[250px] w-[250px] md:h-[450px] md:w-[450px] object-cover rounded-full shadow-2xl' />
              </div>
              <div className='w-full md:w-1/2 flex flex-col justify-center items-center md:items-start text-center md:text-left p-4 space-y-4'>
                <h3 className='text-orange-400 font-sans font-semibold text-base md:text-lg'>Powering Your World with the Best in HandiCraft.</h3>
                <h1 className='text-3xl md:text-5xl font-bold text-white uppercase'>{item.name}</h1>
                <p className="text-white text-sm md:text-lg mt-2 max-w-lg line-clamp-3 overflow-hidden text-ellipsis">{item.description}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default Carousal

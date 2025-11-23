import React from "react";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import amazon from "../../assets/brands/amazon.png"
import amazon1 from "../../assets/brands/amazon_vector.png"
import amazon2 from "../../assets/brands/casio.png"
import amazon3 from "../../assets/brands/moonstar.png"
import amazon4 from "../../assets/brands/randstad.png"
import amazon5 from "../../assets/brands/star.png"
import amazon6 from "../../assets/brands/start_people.png"
import { Autoplay } from "swiper/modules";


const brandLogos = [amazon, amazon1, amazon2, amazon3, amazon4, amazon5, amazon6]

const Brands = () => {
  return (
    <Swiper 
    loop={true}
    slidesPerView={4} 
    centeredSlides={true} 
    spaceBetween={30} 
    grabCursor={true}
    modules={[Autoplay]}
    autoplay={{
        delay: 1000,
        disableOnInteraction: false
    }} className="my-24">
        {
            brandLogos.map((logo , index)=>  <SwiperSlide key={index}><img src={logo} alt="" /></SwiperSlide>)
        }
      
      
    </Swiper>
  );
};

export default Brands;

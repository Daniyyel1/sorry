"use client";

import React, { useState } from "react";
import sorrry from "../../../public/sorrry.gif";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import sad from "../../../public/sad.gif";
import sadd from "../../../public/sadd.gif";
import really from '../../../public/really.png'
const Banner = () => {
  const sorry = [
    {
      id: crypto.randomUUID(),
      img: sorrry,
      text: "i'm sorry Judith",
    },
    {
      id: crypto.randomUUID(),
      img: sad,
      text: "it won't happen again",
    },
    {
      id: crypto.randomUUID(),
      img: sadd,
      text: "let's meet at the gardens tonight",
    },
  ];

    const [show, setShow] = useState(false)

    const isShow = ()=>{
        setShow(!show)
    }

  return (
    <div className=''>
      <div className="mt-50">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
        >
          {sorry.map((s) => (
            <SwiperSlide key={s.id}>
              <div className="flex flex-col justify-center items-center max-h-screen">
                <div className="h-50 w-50 object-center ">
                  <Image src={s.img} alt="gif">

                  </Image>
                </div>
                   <div>
                      <h1 className="capitalize font-bold">{s.text}</h1>
                   </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

             
      </div>
            
    </div>
  );
};

export default Banner;

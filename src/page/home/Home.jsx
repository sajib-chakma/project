import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import Button from "../../utills/Button";
import "./style.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import { IoIosArrowRoundBack, IoIosArrowRoundForward } from "react-icons/io";
import { Link } from "react-router-dom";
import Testimonial from "../../utills/Testimonial";
import ServiceFeatures from './../../Features/ServiceFeatures';
import FeaturedProducts from './../../Features/FeaturedProducts';
import Newsletter from './../../utills/Newsletter';
import OrganicStoreSection from './../../Features/OrganicStoreSection';
import FeatureSection from './../../Features/FeatureSection';
import Count from './../../utills/Count';

const Home = () => {
  return (
    <div>
      <Swiper
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        pagination={{ clickable: true }}
        modules={[Navigation, Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
          <div className="bg-[url('/images/BG.png')] py-10 bg-no-repeat bg-center bg-cover  h-[91vh]">
            <div className="container px-15 mx-auto">
              <div className="lg:grid grid-cols-2 gap-5 flex flex-col lg:flex-row items-center justify-center text-center lg:text-left">
                <div>
                  <img src="/images/fol_juri.jpg" alt="" />
                </div>
                <div>
                  <h4 className="font-poppins font-[500] text-[14px] leading-[100%] uppercase text-[var(--color-branding-success)]">
                    Welcome to shopery
                  </h4>
                  <h2 className="font-poppins font-[600] mb-[20px] text-[32px] lg:text-[72px] leading-[120%] text-[var(--color-gray-scale-gray--900)]">
                    Fresh & Healthy Organic Food
                  </h2>
                  <h4 className="font-poppins font-[400] text-[32px] leading-[120%] text-[var(--color-gray-scale-gray--900)]">
                    Sale up to{" "}
                    <span className="text-[var(--color-branding-warning)] font-bold">
                      30% OFF
                    </span>
                  </h4>
                  <p className="font-poppins font-[400] py-4 text-[14px] leading-[150%] text-[var(--color-gray-scale-gray---500)]">
                    Free shipping on all your order. we deliver, you enjoy
                  </p>
                  <div className="flex justify-center lg:justify-start">
                    <Link to="/about">
                      <Button title="shop now" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="bg-[url('/images/BG.png')] py-10 bg-no-repeat bg-center bg-cover h-[91vh]">
            <div className="container px-15 mx-auto">
              <div className="lg:grid grid-cols-2 items-center gap-5 flex flex-col lg:flex-row items-center justify-center text-center lg:text-left">
                <div>
                  <img src="/images/fol_juri 2.png" alt="" />
                </div>
                <div>
                  <h4 className="font-poppins font-[500] text-[14px] leading-[100%] uppercase text-[var(--color-branding-success)]">
                    Welcome to shopery
                  </h4>
                  <h2 className="font-poppins font-[600] mb-[20px] text-[32px] lg:text-[72px] leading-[120%] text-[var(--color-gray-scale-gray--900)]">
                    Fresh & Healthy Organic Food
                  </h2>
                  <h4 className="font-poppins font-[400] text-[32px] leading-[120%] text-[var(--color-gray-scale-gray--900)]">
                    Sale up to{" "}
                    <span className="text-[var(--color-branding-warning)] font-bold">
                      30% OFF
                    </span>
                  </h4>
                  <p className="font-poppins font-[400] py-4 text-[14px] leading-[150%] text-[var(--color-gray-scale-gray---500)]">
                    Free shipping on all your order. we deliver, you enjoy
                  </p>
                  <div className="flex justify-center lg:justify-start">
                    <Link to="/about">
                      <Button title="shop now" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="bg-[url('/images/BG.png')] py-10 bg-no-repeat bg-center bg-cover h-[91vh]">
            <div className="container px-15 mx-auto">
              <div className="lg:grid grid-cols-2 items-center gap-5 flex flex-col lg:flex-row items-center justify-center text-center lg:text-left">
                <div>
                  <img src="images/fol_juri 3.png" alt="" />
                </div>
                <div>
                  <h4 className="font-poppins font-[500] text-[14px] leading-[100%] uppercase text-[var(--color-branding-success)]">
                    Welcome to shopery
                  </h4>
                  <h2 className="font-poppins font-[600] mb-[20px] text-[32px] lg:text-[72px] leading-[120%] text-[var(--color-gray-scale-gray--900)]">
                    Fresh & Healthy Organic Food
                  </h2>
                  <h4 className="font-poppins font-[400] text-[32px] leading-[120%] text-[var(--color-gray-scale-gray--900)]">
                    Sale up to{" "}
                    <span className="text-[var(--color-branding-warning)] font-bold">
                      30% OFF
                    </span>
                  </h4>
                  <p className="font-poppins font-[400] py-4 text-[14px] leading-[150%] text-[var(--color-gray-scale-gray---500)]">
                    Free shipping on all your order. we deliver, you enjoy
                  </p>
                  <div className="flex justify-center lg:justify-start">
                    <Link to="/about">
                      <Button title="shop now" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <div className="navigation">
          <div className="swiper-button-next">
            <span
              className=" next hidden lg:flex !z-50 absolute right-10 top-[50%] w-[45px] h-[45px] bg-white text-black rounded-full items-center justify-center cursor-pointer leading-4 transform -translate-y-1/2">
              <IoIosArrowRoundForward />
            </span>
          </div>
        </div>

        <div className="navigation">
          <div className="swiper-button-prev">
            <span
              className=" prev hidden lg:flex !z-50 absolute left-10 top-[50%] w-[45px] h-[45px] bg-white text-black rounded-full items-center justify-center cursor-pointer leading-4 transform -translate-y-1/2">
              <IoIosArrowRoundBack />
            </span>
          </div>
        </div>
      </Swiper>


      <ServiceFeatures />
      <FeaturedProducts />
      <OrganicStoreSection />
      <FeatureSection />
      <Count />
      <Testimonial />
      <Newsletter />


    </div>
  );
};

export default Home;
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Container, Box } from '@mui/material';
import SlideContent from './SlideContent';
import SlideImage from './SlideImage';
import AnimatedSVG from './AnimatedSVG';

const Slide_1 = ({banner}) => {

  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 3;

  const gradients = [
    "from-slate-900 via-purple-900 to-slate-900",
    "from-slate-900 via-emerald-900 to-slate-900",
    "from-slate-900 via-blue-900 to-slate-900"
  ];

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000); // 5 seconds per slide

    return () => clearInterval(interval);
  }, [totalSlides]);

  return (
    <>
      <div className={`slide_1 bg-gradient-to-br ${gradients[currentSlide]} pb-2 pt-5 flex items-center justify-center overflow-hidden`}>
        <div className="slideWrapper container-2 flex flex-col-reverse lg:flex-row items-center justify-center gap-x-4 w-full">
          <div className="leftContetnt h-full w-full flex items-start lg:items-center">
            <SlideContent slide={currentSlide} banner={banner} />
          </div>
          <div className="rightContent h-full w-full flex items-center justify-center">
            <SlideImage slide={currentSlide} banner={banner} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Slide_1;
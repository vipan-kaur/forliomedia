import React from 'react';
import HomeVideo from '../components/home/video';
import Homesec1 from '../components/home/homesec1';
import ScrollTriggered from '../components/whatwedo/points';
import Swiper from '../components/ui/swiper';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-transparent overflow-hidden">
     
      <div className="relative z-10">
        <Homesec1 />
        
      </div>
      <ScrollTriggered />

       <HomeVideo />
       
    </div>
  );
}

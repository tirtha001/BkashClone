import React from 'react';
import Header from './components/Header';
import ServiceGrid from './components/ServiceGrid';
import BottomNav from './components/BottomNav';
import MyBkash from './components/MyBkash';
import BannerSlider from './components/BannerSlider';
import BkashCache from './components/BkashCache';
import BkashBundle from './components/BkashBundle';
import Suggestions from './components/Suggestions';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <Header />
      <ServiceGrid />
      <BottomNav />
      <MyBkash />
      <BannerSlider />
      <BkashCache/>
      <BkashBundle/>
      <Suggestions/>
    </div>
  );
}

export default App;
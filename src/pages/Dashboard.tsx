import React from 'react';
import StatsOverview from '@/components/StatsOverview';
import UsageChart from '@/components/UsageChart';
import CarGallery from '@/components/CarGallery';
import UserProfile from '@/components/UserProfile';
import HistoryFeed from '@/components/HistoryFeed';
import ChatInterface from '@/components/ChatInterface';
import NewInfoInput from '@/components/NewInfoInput';
import DealershipOffers from '@/components/DealershipOffers';
import SpecialDeals from '@/components/SpecialDeals';

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Stats Overview */}
      <StatsOverview />
      
      {/* Special Deals Row */}
      <SpecialDeals />
      
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Usage Chart - Takes 2 columns on large screens */}
        <div className="lg:col-span-2">
          <UsageChart />
        </div>
        
        {/* Previous Searches */}
        <div className="lg:col-span-1" style={{height:480,overflowY:'scroll'}}>
          <HistoryFeed />
        </div>
      </div>
      
      {/* Second Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Dealership Offers */}
        <DealershipOffers />
        
        {/* User Profile */}
        <UserProfile />
      </div>
      
      {/* Third Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Car Gallery */}
        <CarGallery />
        
        {/* New Info Input */}
        <NewInfoInput />
      </div>
    </div>
  );
}
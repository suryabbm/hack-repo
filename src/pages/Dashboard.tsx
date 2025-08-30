import React from 'react';
import StatsOverview from '@/components/StatsOverview';
import UsageChart3D from '@/components/UsageChart3D';
import CarGallery from '@/components/CarGallery';
import UserProfile from '@/components/UserProfile';
import HistoryFeed from '@/components/HistoryFeed';
import ChatInterface from '@/components/ChatInterface';
import NewInfoInput from '@/components/NewInfoInput';

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Stats Overview */}
      <StatsOverview />
      
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 3D Chart - Takes 2 columns on large screens */}
        <div className="lg:col-span-2">
          <UsageChart3D />
        </div>
        
        {/* New Info Input */}
        <div className="lg:col-span-1">
          <NewInfoInput />
        </div>
      </div>
      
      {/* Second Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Car Gallery */}
        <CarGallery />
        
        {/* User Profile */}
        <UserProfile />
      </div>
      
      {/* Third Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* History Feed */}
        <HistoryFeed />
        
        {/* Chat Interface */}
        <ChatInterface />
      </div>
    </div>
  );
}
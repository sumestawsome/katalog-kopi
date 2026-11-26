import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import CompareFloatingDock from '../components/comparison/CompareFloatingDock';
import CompareModal from '../components/comparison/CompareModal';
import BaristaChatDrawer from '../components/chat/BaristaChatDrawer';

const PublicLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-stone-100 text-stone-900">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CompareFloatingDock />
      <CompareModal />
      <BaristaChatDrawer />
    </div>
  );
};

export default PublicLayout;

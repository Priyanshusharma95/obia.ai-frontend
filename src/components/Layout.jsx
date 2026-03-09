import React from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      
      {/* Main Content */}
      <div className="lg:pl-64">
        <main className="pb-20 lg:pb-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;

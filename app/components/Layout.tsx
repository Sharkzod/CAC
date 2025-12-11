import React from 'react';
import Header from './Header';
import ContactWidget from './ContactWidget';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="pb-20">{children}</main>
      <ContactWidget />
    </div>
  );
};

export default Layout;
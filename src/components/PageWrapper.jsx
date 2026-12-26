// src/components/PageWrapper.jsx
// Wraps any page with the menu and the ChatWidget: add once, works everywhere

import Navbar from './Navbar';
import ChatWidget from './ChatWidget';

export default function PageWrapper({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <ChatWidget />
    </>
  );
}

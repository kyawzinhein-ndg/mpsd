// src/App.jsx

import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from '@/pages/HomePage';
import ContactPage from '@/pages/ContactPage';
import LearningPage from '@/pages/LearningPage';
import BottomNav from '@/components/BottomNav';
import MenuDrawer from '@/components/MenuDrawer';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-muted/40">
      <div className="mx-auto flex h-screen max-w-md flex-col border-x bg-background font-sans">
        {/* --- THE FIX IS HERE: Removed "overflow-y-auto" --- */}
        <main className="relative flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/learning" element={<LearningPage />} />
          </Routes>
        </main>
        
        <BottomNav onMenuClick={() => setIsMenuOpen(true)} />
        
        <MenuDrawer isOpen={isMenuOpen} onOpenChange={setIsMenuOpen} />
      </div>
    </div>
  );
}
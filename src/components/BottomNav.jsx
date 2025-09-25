import { NavLink } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { IoHomeOutline, IoListOutline, IoSchoolOutline, IoMenuOutline } from 'react-icons/io5';

const navItems = [
  { to: '/', icon: IoHomeOutline, label: 'Home' },
  { to: '/contact', icon: IoListOutline, label: 'Contact' },
  { to: '/learning', icon: IoSchoolOutline, label: 'Learning' },
];

export default function BottomNav({ onMenuClick }) {
  return (
    <footer className="sticky bottom-0 z-10 border-t bg-background/90 backdrop-blur-lg">
      <nav className="flex h-16 items-center justify-around">
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) =>
            `flex flex-col items-center gap-1 p-2 text-muted-foreground transition-colors
             ${isActive ? 'text-primary' : 'hover:text-primary/80'}`
          }>
            <item.icon className="h-6 w-6" />
            <span className="text-xs font-medium">{item.label}</span>
          </NavLink>
        ))}
        <Button variant="ghost" onClick={onMenuClick} className="flex flex-col items-center gap-1 p-2 text-muted-foreground h-auto">
          <IoMenuOutline className="h-6 w-6" />
          <span className="text-xs font-medium">Menu</span>
        </Button>
      </nav>
    </footer>
  );
}
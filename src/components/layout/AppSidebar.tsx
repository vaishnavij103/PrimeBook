"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { 
  LayoutDashboard, 
  CalendarCheck, 
  LogOut, 
  Settings, 
  CircleDot,
  Hexagon
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function AppSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  
  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Bookings', href: '/bookings', icon: CalendarCheck },
  ];

  const bottomItems = [
    { name: 'Settings', href: '#', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-card border-r flex flex-col h-screen fixed left-0 top-0 z-40 transition-colors duration-300">
      <div className="p-6 flex items-center gap-2">
        <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center text-white glow-blue">
          <Hexagon className="fill-white" size={24} />
        </div>
        <span className="text-xl font-bold tracking-tight gradient-text">PrimeBook</span>
      </div>

      <div className="px-4 mb-4">
        <div className="p-3 bg-muted/30 rounded-2xl flex items-center gap-3">
          <Avatar className="h-10 w-10 border-2 border-primary/20">
            <AvatarImage src={PlaceHolderImages.find(i => i.id === 'user-avatar')?.imageUrl} />
            <AvatarFallback>{user?.name?.charAt(0) || 'U'}</AvatarFallback>
          </Avatar>
          <div className="overflow-hidden">
            <p className="text-sm font-semibold truncate">{user?.name || 'Guest User'}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.role || 'User'}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => (
          <Link 
            key={item.name} 
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group",
              pathname === item.href 
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                : "hover:bg-muted text-muted-foreground hover:text-foreground"
            )}
          >
            <item.icon size={20} className={cn(pathname === item.href ? "text-white" : "text-muted-foreground group-hover:text-primary")} />
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="px-4 py-4 border-t space-y-1">
        {bottomItems.map((item) => (
          <Link 
            key={item.name} 
            href={item.href}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium hover:bg-muted text-muted-foreground transition-all"
          >
            <item.icon size={20} />
            {item.name}
          </Link>
        ))}
        
        <div className="px-4 py-3 flex items-center justify-between text-xs text-muted-foreground mt-4">
          <div className="flex items-center gap-2">
            <CircleDot size={12} className="text-emerald-500 animate-pulse" />
            <span>API Online</span>
          </div>
        </div>

        <Button 
          variant="ghost" 
          onClick={logout}
          className="w-full justify-start gap-3 px-4 py-6 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10 hover:text-destructive transition-all"
        >
          <LogOut size={20} />
          Logout
        </Button>
      </div>
    </aside>
  );
}
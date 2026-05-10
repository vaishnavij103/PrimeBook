
"use client";

import { useTheme } from '@/context/ThemeContext';
import { useLocation } from '@/context/LocationContext';
import { Moon, Sun, Search, Bell, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { selectedCity, setSelectedCity, cities } = useLocation();

  return (
    <nav className="h-16 flex items-center justify-between px-8 border-b bg-card sticky top-0 z-30 transition-colors duration-300">
      <div className="flex items-center gap-6 flex-1">
        <div className="flex items-center gap-2 min-w-[180px]">
          <MapPin size={18} className="text-primary" />
          <Select value={selectedCity} onValueChange={(val: any) => setSelectedCity(val)}>
            <SelectTrigger className="border-none bg-muted/50 h-9 rounded-xl focus:ring-0">
              <SelectValue placeholder="Select City" />
            </SelectTrigger>
            <SelectContent>
              {cities.map(city => (
                <SelectItem key={city} value={city}>{city}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="relative w-full max-w-md hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search rooms..." 
            className="pl-10 bg-muted/50 border-none h-9 rounded-xl focus-visible:ring-primary/30"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full"></span>
        </Button>
        
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={toggleTheme}
          className="rounded-full"
        >
          {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
      </div>
    </nav>
  );
}

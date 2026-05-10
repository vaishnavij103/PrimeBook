
"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useLocation } from '@/context/LocationContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  CalendarDays, 
  Clock, 
  CheckCircle2, 
  Plus,
  MapPin
} from 'lucide-react';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

// Mock data shared conceptually with bookings
const ALL_ROOMS_DATA = [
  { id: '1', name: 'Pune Executive A', city: 'Pune', floor: '4th Floor' },
  { id: '2', name: 'Pune Creative Hub', city: 'Pune', floor: '2nd Floor' },
  { id: '3', name: 'Mumbai Boardroom', city: 'Mumbai', floor: '10th Floor' },
  { id: '4', name: 'Mumbai Focus Pod', city: 'Mumbai', floor: '8th Floor' },
  { id: '5', name: 'Coimbatore Zen', city: 'Coimbatore', floor: '1st Floor' },
  { id: '6', name: 'Coimbatore Tech Lab', city: 'Coimbatore', floor: '3rd Floor' },
  { id: '7', name: 'Bangalore Studio', city: 'Bangalore', floor: '5th Floor' },
];

const StatCard = ({ title, value, icon: Icon, description }: any) => (
  <Card className="rounded-2xl border-none shadow-sm hover:shadow-md transition-shadow group">
    <CardContent className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary transition-colors">
          <Icon className="h-6 w-6 text-primary group-hover:text-white" />
        </div>
        <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20">
          +12%
        </Badge>
      </div>
      <h3 className="text-3xl font-bold mb-1">{value}</h3>
      <p className="text-sm font-semibold text-foreground/80 mb-1">{title}</p>
      <p className="text-xs text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

export default function DashboardPage() {
  const { user } = useAuth();
  const { selectedCity } = useLocation();
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    setCurrentDate(format(new Date(), 'EEEE, MMMM do yyyy'));
  }, []);

  const cityRooms = useMemo(() => {
    return ALL_ROOMS_DATA.filter(r => r.city === selectedCity);
  }, [selectedCity]);

  const stats = [
    { title: 'Rooms in ' + selectedCity, value: cityRooms.length.toString(), icon: Users, description: 'Available for booking' },
    { title: 'Total Bookings', value: '148', icon: CalendarDays, description: 'All time meetings' },
    { title: 'Today\'s Meetings', value: '8', icon: Clock, description: 'Scheduled for today' },
    { title: 'My Bookings', value: '5', icon: CheckCircle2, description: 'Your active slots' },
  ];

  const upcomingMeetings = [
    { id: 1, title: 'Product Sync', room: cityRooms[0]?.name || 'Boardroom', time: '10:00 AM - 11:30 AM', status: 'Upcoming' },
    { id: 2, title: 'Design Review', room: cityRooms[1]?.name || 'Creative Hub', time: '1:00 PM - 2:00 PM', status: 'Upcoming' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold mb-1">Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
          <p className="text-muted-foreground flex items-center gap-2">
            <MapPin size={14} /> Currently viewing <strong>{selectedCity}</strong> office • {currentDate}
          </p>
        </div>
        <Button size="lg" className="rounded-xl glow-blue gradient-bg">
          <Plus className="mr-2 h-5 w-5" /> Quick Book
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <StatCard key={i} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 rounded-2xl border-none shadow-sm overflow-hidden">
          <CardHeader className="p-8 border-b bg-card">
            <CardTitle className="text-xl">Instant Booking in {selectedCity}</CardTitle>
            <CardDescription>Reserve a space right now in few seconds</CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Select Room</label>
                <Select key={selectedCity}>
                  <SelectTrigger className="h-12 rounded-xl bg-muted/50 border-none">
                    <SelectValue placeholder="Choose a room" />
                  </SelectTrigger>
                  <SelectContent>
                    {cityRooms.map(room => (
                      <SelectItem key={room.id} value={room.id}>{room.name} ({room.floor})</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Date</label>
                <Select defaultValue="today">
                  <SelectTrigger className="h-12 rounded-xl bg-muted/50 border-none">
                    <SelectValue placeholder="Select date" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="tomorrow">Tomorrow</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Start Time</label>
                <Select>
                  <SelectTrigger className="h-12 rounded-xl bg-muted/50 border-none">
                    <SelectValue placeholder="09:00 AM" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="9">09:00 AM</SelectItem>
                    <SelectItem value="10">10:00 AM</SelectItem>
                    <SelectItem value="11">11:00 AM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Duration</label>
                <Select defaultValue="30">
                  <SelectTrigger className="h-12 rounded-xl bg-muted/50 border-none">
                    <SelectValue placeholder="30 mins" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="60">1 hour</SelectItem>
                    <SelectItem value="120">2 hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button className="w-full h-14 text-lg rounded-xl font-semibold gradient-bg shadow-lg shadow-primary/20">
              Book Now
            </Button>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-none shadow-sm h-full">
          <CardHeader className="p-8 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl">Upcoming Today</CardTitle>
              <CardDescription>Your schedule in {selectedCity}</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-primary font-semibold">View All</Button>
          </CardHeader>
          <CardContent className="px-8 pb-8">
            <div className="space-y-4">
              {cityRooms.length > 0 ? (
                upcomingMeetings.map((meeting) => (
                  <div key={meeting.id} className="p-4 bg-muted/30 rounded-2xl hover:bg-muted/50 transition-colors cursor-pointer border border-transparent hover:border-primary/20 group">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold group-hover:text-primary transition-colors">{meeting.title}</h4>
                      <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-wider">{meeting.status}</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Users size={14} />
                      <span>{meeting.room}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                      <Clock size={14} />
                      <span>{meeting.time}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mb-4">
                    <CalendarDays className="text-muted-foreground" size={24} />
                  </div>
                  <p className="font-medium text-muted-foreground">No rooms in {selectedCity}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

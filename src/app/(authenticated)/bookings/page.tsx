"use client";

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Monitor, 
  Wifi, 
  Tv, 
  MapPin, 
  Check, 
  ChevronRight,
  Filter,
  Search as SearchIcon
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Input } from '@/components/ui/input';

const rooms = [
  { 
    id: 1, 
    name: 'Executive Boardroom', 
    capacity: 12, 
    floor: 'Floor 4', 
    image: PlaceHolderImages.find(i => i.id === 'meeting-room-1')?.imageUrl,
    features: ['Projector', 'AC', 'Video Call', 'Whiteboard'],
    status: 'ACTIVE'
  },
  { 
    id: 2, 
    name: 'Creative Studio', 
    capacity: 8, 
    floor: 'Floor 2', 
    image: PlaceHolderImages.find(i => i.id === 'meeting-room-2')?.imageUrl,
    features: ['High-speed Wifi', 'TV', 'Coffee Bar'],
    status: 'ACTIVE'
  },
  { 
    id: 3, 
    name: 'Zen Pod', 
    capacity: 2, 
    floor: 'Floor 1', 
    image: PlaceHolderImages.find(i => i.id === 'meeting-room-3')?.imageUrl,
    features: ['Quiet Zone', 'Ergonomic Desk'],
    status: 'ACTIVE'
  },
];

const FeatureIcon = ({ name }: { name: string }) => {
  if (name.includes('Wifi')) return <Wifi size={14} />;
  if (name.includes('Projector')) return <Monitor size={14} />;
  if (name.includes('TV')) return <Tv size={14} />;
  return <Check size={14} />;
};

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState('rooms');

  return (
    <Tabs 
      value={activeTab} 
      onValueChange={setActiveTab} 
      className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500"
    >
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold mb-1">Bookings</h1>
          <p className="text-muted-foreground">Find and manage your meeting spaces</p>
        </div>
        
        <TabsList className="bg-muted/50 p-1 rounded-2xl h-auto border-none">
          <TabsTrigger 
            value="rooms" 
            className="rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-sm px-6 py-2"
          >
            Room Listing
          </TabsTrigger>
          <TabsTrigger 
            value="my-bookings" 
            className="rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-sm px-6 py-2"
          >
            My Bookings
          </TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="rooms" className="mt-0 space-y-8 outline-none">
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[300px]">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input className="pl-10 h-12 rounded-xl bg-card border-none shadow-sm" placeholder="Search rooms by name or feature..." />
          </div>
          <Button variant="outline" className="h-12 px-6 rounded-xl bg-card border-none shadow-sm gap-2">
            <Filter size={18} />
            Filters
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <Card key={room.id} className="overflow-hidden border-none shadow-sm hover:shadow-xl transition-all group rounded-2xl">
              <div className="relative h-48 w-full overflow-hidden">
                <Image 
                  src={room.image || ''} 
                  alt={room.name} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-emerald-500 text-white border-none px-3 py-1 font-bold">
                    {room.status}
                  </Badge>
                </div>
                <div className="absolute bottom-4 right-4">
                  <Badge variant="secondary" className="glass bg-black/40 text-white backdrop-blur-md border-white/20">
                    <MapPin size={12} className="mr-1" /> {room.floor}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">{room.name}</h3>
                    <div className="flex items-center text-sm text-muted-foreground gap-2">
                      <Users size={16} />
                      <span>Capacity: {room.capacity} people</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {room.features.map((feature, i) => (
                    <Badge key={i} variant="secondary" className="bg-muted/50 text-muted-foreground hover:text-foreground flex items-center gap-1.5 px-2.5 py-1">
                      <FeatureIcon name={feature} />
                      {feature}
                    </Badge>
                  ))}
                </div>

                <Button className="w-full h-12 rounded-xl font-semibold gradient-bg glow-blue group">
                  Book Room
                  <ChevronRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="my-bookings" className="mt-0 outline-none">
        <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
          <div className="p-8 border-b flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h3 className="text-xl font-bold">Manage Bookings</h3>
            <div className="flex items-center gap-2">
               <Button variant="ghost" size="sm">Export CSV</Button>
               <Button variant="ghost" size="sm">Refresh</Button>
            </div>
          </div>
          <CardContent className="p-0 relative">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-muted/30 text-muted-foreground text-sm font-medium uppercase tracking-wider">
                  <tr>
                    <th className="px-8 py-4">Room</th>
                    <th className="px-8 py-4">Date & Time</th>
                    <th className="px-8 py-4">Status</th>
                    <th className="px-8 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {[1, 2, 3].map((item) => (
                    <tr key={item} className="hover:bg-muted/10 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl overflow-hidden relative">
                             <Image src={rooms[item-1]?.image || ''} alt="" fill className="object-cover" />
                          </div>
                          <div>
                            <p className="font-semibold">{rooms[item-1]?.name}</p>
                            <p className="text-xs text-muted-foreground">{rooms[item-1]?.floor}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <p className="font-medium">March {15 + item}, 2024</p>
                        <p className="text-xs text-muted-foreground">10:00 AM - 11:30 AM</p>
                      </td>
                      <td className="px-8 py-6">
                        <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-500 border-none">
                          Confirmed
                        </Badge>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10">Modify</Button>
                          <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10">Cancel</Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="p-8 flex flex-col items-center justify-center text-center opacity-0 pointer-events-none absolute inset-0 bg-card/80 backdrop-blur-sm transition-opacity">
               <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center mb-4">
                 <CalendarDays className="text-muted-foreground" size={32} />
               </div>
               <h4 className="text-xl font-bold mb-2">No bookings yet</h4>
               <p className="text-muted-foreground max-w-xs">You haven't booked any rooms. Head over to Room Listing to find a workspace.</p>
               <Button className="mt-6 gradient-bg rounded-xl px-8" onClick={() => setActiveTab('rooms')}>Browse Rooms</Button>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}

function CalendarDays(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
      <path d="M8 14h.01" />
      <path d="M12 14h.01" />
      <path d="M16 14h.01" />
      <path d="M8 18h.01" />
      <path d="M12 18h.01" />
      <path d="M16 18h.01" />
    </svg>
  );
}
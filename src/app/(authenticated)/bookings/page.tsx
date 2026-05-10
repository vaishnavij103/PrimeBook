"use client";

import React, { useState, useMemo } from 'react';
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
  Search as SearchIcon,
  X,
  Coffee,
  Video,
  Wind
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const allRooms = [
  { 
    id: 1, 
    name: 'Executive Boardroom', 
    capacity: 12, 
    floor: 'Floor 4', 
    image: PlaceHolderImages.find(i => i.id === 'meeting-room-1')?.imageUrl,
    features: ['Projector', 'AC', 'Video Call', 'Whiteboard'],
    status: 'Available'
  },
  { 
    id: 2, 
    name: 'Creative Studio', 
    capacity: 8, 
    floor: 'Floor 2', 
    image: PlaceHolderImages.find(i => i.id === 'meeting-room-2')?.imageUrl,
    features: ['Wifi', 'TV', 'Coffee Bar'],
    status: 'Available'
  },
  { 
    id: 3, 
    name: 'Zen Pod', 
    capacity: 2, 
    floor: 'Floor 1', 
    image: PlaceHolderImages.find(i => i.id === 'meeting-room-3')?.imageUrl,
    features: ['Quiet Zone', 'Ergonomic Desk'],
    status: 'Occupied'
  },
  { 
    id: 4, 
    name: 'Innovation Lab', 
    capacity: 20, 
    floor: 'Floor 4', 
    image: PlaceHolderImages.find(i => i.id === 'meeting-room-1')?.imageUrl,
    features: ['Projector', 'VR Setup', 'Whiteboard', 'AC'],
    status: 'Available'
  },
  { 
    id: 5, 
    name: 'Focus Room A', 
    capacity: 4, 
    floor: 'Floor 3', 
    image: PlaceHolderImages.find(i => i.id === 'meeting-room-2')?.imageUrl,
    features: ['Wifi', 'AC'],
    status: 'Maintenance'
  },
  { 
    id: 6, 
    name: 'Glass Box', 
    capacity: 6, 
    floor: 'Floor 2', 
    image: PlaceHolderImages.find(i => i.id === 'meeting-room-3')?.imageUrl,
    features: ['Projector', 'Glass Walls', 'Wifi'],
    status: 'Available'
  },
];

const AMENITIES = ['Projector', 'Wifi', 'AC', 'Whiteboard', 'Coffee Bar', 'Video Call', 'TV'];
const FLOORS = ['Floor 1', 'Floor 2', 'Floor 3', 'Floor 4'];
const STATUSES = ['Available', 'Occupied', 'Maintenance'];

const FeatureIcon = ({ name }: { name: string }) => {
  const iconProps = { size: 14, className: "text-muted-foreground" };
  if (name.includes('Wifi')) return <Wifi {...iconProps} />;
  if (name.includes('Projector')) return <Monitor {...iconProps} />;
  if (name.includes('TV')) return <Tv {...iconProps} />;
  if (name.includes('Coffee')) return <Coffee {...iconProps} />;
  if (name.includes('Video')) return <Video {...iconProps} />;
  if (name.includes('AC')) return <Wind {...iconProps} />;
  return <Check {...iconProps} />;
};

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState('rooms');
  const [search, setSearch] = useState('');
  const [selectedFloor, setSelectedFloor] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [minCapacity, setMinCapacity] = useState<string>('0');
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const filteredRooms = useMemo(() => {
    return allRooms.filter(room => {
      const matchesSearch = room.name.toLowerCase().includes(search.toLowerCase()) || 
                            room.features.some(f => f.toLowerCase().includes(search.toLowerCase()));
      const matchesFloor = selectedFloor === 'all' || room.floor === selectedFloor;
      const matchesStatus = selectedStatus === 'all' || room.status === selectedStatus;
      const matchesCapacity = room.capacity >= parseInt(minCapacity);
      const matchesAmenities = selectedAmenities.length === 0 || 
                               selectedAmenities.every(a => room.features.includes(a));
      
      return matchesSearch && matchesFloor && matchesStatus && matchesCapacity && matchesAmenities;
    });
  }, [search, selectedFloor, selectedStatus, minCapacity, selectedAmenities]);

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
    );
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedFloor('all');
    setSelectedStatus('all');
    setMinCapacity('0');
    setSelectedAmenities([]);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Available': return <Badge className="bg-emerald-500 text-white border-none">Available</Badge>;
      case 'Occupied': return <Badge variant="secondary" className="bg-amber-500/10 text-amber-500 border-none">Occupied</Badge>;
      case 'Maintenance': return <Badge variant="destructive" className="bg-destructive/10 text-destructive border-none">Maintenance</Badge>;
      default: return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold mb-1">Bookings</h1>
          <p className="text-muted-foreground">Find and manage your meeting spaces</p>
        </div>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="bg-muted/50 p-1 rounded-2xl border-none">
          <TabsList className="bg-transparent border-none">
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
        </Tabs>
      </div>

      <Tabs value={activeTab} className="w-full">
        <TabsContent value="rooms" className="mt-0 outline-none">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <aside className="lg:col-span-1 space-y-6">
              <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
                <CardContent className="p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold flex items-center gap-2">
                      <Filter size={18} /> Filters
                    </h3>
                    <Button variant="ghost" size="sm" onClick={clearFilters} className="text-xs h-8">
                      Reset
                    </Button>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Search</Label>
                      <div className="relative">
                        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          className="pl-10 h-10 rounded-xl bg-muted/50 border-none" 
                          placeholder="Name or feature..." 
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Location</Label>
                      <Select value={selectedFloor} onValueChange={setSelectedFloor}>
                        <SelectTrigger className="h-10 rounded-xl bg-muted/50 border-none">
                          <SelectValue placeholder="All Floors" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Floors</SelectItem>
                          {FLOORS.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Status</Label>
                      <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                        <SelectTrigger className="h-10 rounded-xl bg-muted/50 border-none">
                          <SelectValue placeholder="All Statuses" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Statuses</SelectItem>
                          {STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Min Capacity</Label>
                      <Select value={minCapacity} onValueChange={setMinCapacity}>
                        <SelectTrigger className="h-10 rounded-xl bg-muted/50 border-none">
                          <SelectValue placeholder="Any" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">Any</SelectItem>
                          <SelectItem value="2">2+ People</SelectItem>
                          <SelectItem value="5">5+ People</SelectItem>
                          <SelectItem value="10">10+ People</SelectItem>
                          <SelectItem value="20">20+ People</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Amenities</Label>
                      <div className="space-y-2">
                        {AMENITIES.map(amenity => (
                          <div key={amenity} className="flex items-center space-x-2">
                            <Checkbox 
                              id={`amenity-${amenity}`} 
                              checked={selectedAmenities.includes(amenity)}
                              onCheckedChange={() => toggleAmenity(amenity)}
                              className="rounded-md"
                            />
                            <Label htmlFor={`amenity-${amenity}`} className="text-sm font-medium cursor-pointer flex items-center gap-2">
                              <FeatureIcon name={amenity} />
                              {amenity}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </aside>

            {/* Room List */}
            <div className="lg:col-span-3 space-y-4">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted-foreground font-medium">
                  Showing <span className="text-foreground">{filteredRooms.length}</span> rooms
                </p>
              </div>

              {filteredRooms.length > 0 ? (
                filteredRooms.map((room) => (
                  <Card key={room.id} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-all group rounded-2xl">
                    <CardContent className="p-0">
                      <div className="flex flex-col md:flex-row">
                        <div className="relative h-48 md:h-auto md:w-64 shrink-0 overflow-hidden">
                          <Image 
                            src={room.image || ''} 
                            alt={room.name} 
                            fill 
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-6 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{room.name}</h3>
                                <div className="flex items-center text-sm text-muted-foreground gap-3 mt-1">
                                  <span className="flex items-center gap-1.5">
                                    <MapPin size={14} /> {room.floor}
                                  </span>
                                  <span className="flex items-center gap-1.5">
                                    <Users size={14} /> {room.capacity} people
                                  </span>
                                </div>
                              </div>
                              {getStatusBadge(room.status)}
                            </div>
                            
                            <div className="flex flex-wrap gap-2 my-4">
                              {room.features.map((feature, i) => (
                                <Badge key={i} variant="secondary" className="bg-muted/50 text-muted-foreground flex items-center gap-1.5 px-2.5 py-1">
                                  <FeatureIcon name={feature} />
                                  {feature}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-4 border-t">
                             <p className="text-sm font-medium text-primary">View Details</p>
                             <Button className="h-10 rounded-xl font-semibold gradient-bg glow-blue group px-6">
                              Book Now
                              <ChevronRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center bg-card rounded-2xl border-none shadow-sm">
                  <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center mb-4">
                    <X className="text-muted-foreground" size={32} />
                  </div>
                  <h4 className="text-xl font-bold mb-2">No rooms found</h4>
                  <p className="text-muted-foreground max-w-xs">We couldn't find any rooms matching your current filters. Try adjusting them.</p>
                  <Button variant="outline" className="mt-6 rounded-xl" onClick={clearFilters}>Clear All Filters</Button>
                </div>
              )}
            </div>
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
            <CardContent className="p-0">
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
                               <Image src={allRooms[item-1]?.image || ''} alt="" fill className="object-cover" />
                            </div>
                            <div>
                              <p className="font-semibold">{allRooms[item-1]?.name}</p>
                              <p className="text-xs text-muted-foreground">{allRooms[item-1]?.floor}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <p className="font-medium">March {15 + item}, 2024</p>
                          <p className="text-xs text-muted-foreground">10:00 AM - 11:30 AM</p>
                        </td>
                        <td className="px-8 py-6">
                          <Badge className="bg-emerald-500/10 text-emerald-500 border-none">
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
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

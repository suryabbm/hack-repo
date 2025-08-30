import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Camera, Eye, Download } from 'lucide-react';
import carMainImage from '@/assets/car-main.jpg';
import carInteriorImage from '@/assets/car-interior.jpg';

const galleryItems = [
  {
    id: 1,
    title: "Exterior - Front View",
    image: carMainImage,
    type: "Exterior",
    date: "2024-01-15",
    tags: ["Front", "Studio", "Blue"]
  },
  {
    id: 2,
    title: "Interior Dashboard",
    image: carInteriorImage,
    type: "Interior",
    date: "2024-01-14",
    tags: ["Dashboard", "Tech", "Premium"]
  },
  {
    id: 3,
    title: "Side Profile",
    image: carMainImage,
    type: "Exterior",
    date: "2024-01-13",
    tags: ["Side", "Dynamic", "Motion"]
  },
  {
    id: 4,
    title: "Rear View",
    image: carMainImage,
    type: "Exterior",
    date: "2024-01-12",
    tags: ["Rear", "Lighting", "Design"]
  }
];

export default function CarGallery() {
  return (
    <Card className="automotive-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Camera className="h-5 w-5 text-primary" />
          <span className="gradient-text">Vehicle Gallery</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {galleryItems.map((item) => (
            <div key={item.id} className="group relative overflow-hidden rounded-lg border border-border">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="text-xs">
                    {item.type}
                  </Badge>
                  <span className="text-white text-xs">{item.date}</span>
                </div>
                <div className="flex gap-1 mb-3">
                  {item.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs text-white border-white/30">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="secondary" className="flex-1">
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 text-white border-white/30 hover:bg-white/20">
                    <Download className="h-3 w-3 mr-1" />
                    Save
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
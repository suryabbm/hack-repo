import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, MapPin, Phone, ChevronRight, Tag, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const dealershipOffers = [
  {
    id: 1,
    dealerName: "Bay Area Lexus",
    logo: "🏢",
    rating: 4.8,
    distance: "2.3 miles",
    phone: "(555) 123-4567",
    offers: [
      { type: "Special APR", value: "0.9% for 60 months" },
      { type: "Cash Back", value: "$2,500" }
    ],
    featuredCar: "2024 Lexus ES350",
    price: "$42,500",
    savings: "$3,500 off MSRP",
    urgency: "Offer ends in 3 days"
  },
  {
    id: 2,
    dealerName: "Premium Auto Group",
    logo: "🚗",
    rating: 4.6,
    distance: "5.1 miles",
    phone: "(555) 987-6543",
    offers: [
      { type: "Lease Special", value: "$399/month" },
      { type: "Trade-in Bonus", value: "+$1,000" }
    ],
    featuredCar: "2024 BMW 328i",
    price: "$39,900",
    savings: "$4,200 off MSRP",
    urgency: "Limited inventory"
  },
  {
    id: 3,
    dealerName: "Metro Toyota",
    logo: "🎯",
    rating: 4.7,
    distance: "3.8 miles",
    phone: "(555) 456-7890",
    offers: [
      { type: "No Payments", value: "90 days" },
      { type: "Warranty", value: "Extended 7yr/100k" }
    ],
    featuredCar: "2024 Camry Hybrid",
    price: "$31,200",
    savings: "$2,100 off MSRP",
    urgency: "Weekend special"
  }
];

export default function DealershipOffers() {
  const navigate = useNavigate();

  const handleChatNow = (dealerName: string) => {
    navigate('/chat', { state: { dealer: dealerName } });
  };

  return (
    <Card className="automotive-card">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Tag className="h-5 w-5 text-primary" />
            <span className="gradient-text">Dealership Offers Near You</span>
          </div>
          <Badge variant="secondary" className="animate-pulse">
            Live Deals
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {dealershipOffers.map((dealer) => (
            <div
              key={dealer.id}
              className="p-4 rounded-lg border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{dealer.logo}</div>
                  <div>
                    <h3 className="font-semibold text-lg">{dealer.dealerName}</h3>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                        <span>{dealer.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span>{dealer.distance}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        <span>{dealer.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <Badge variant="destructive" className="animate-pulse">
                  <Clock className="h-3 w-3 mr-1" />
                  {dealer.urgency}
                </Badge>
              </div>

              <div className="bg-muted/30 rounded-lg p-3 mb-3">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-medium">{dealer.featuredCar}</p>
                    <p className="text-2xl font-bold text-primary">{dealer.price}</p>
                    <p className="text-sm text-success">{dealer.savings}</p>
                  </div>
                  <div className="text-right">
                    {dealer.offers.map((offer, idx) => (
                      <Badge key={idx} variant="outline" className="mb-1 block">
                        {offer.type}: {offer.value}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button 
                  variant="default" 
                  className="flex-1"
                  onClick={() => handleChatNow(dealer.dealerName)}
                >
                  Chat Now
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
                <Button variant="outline" className="flex-1">
                  View Inventory
                </Button>
                <Button variant="ghost" size="sm">
                  Save Deal
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
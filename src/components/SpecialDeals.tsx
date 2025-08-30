import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Percent, Zap, Gift, Calendar, ArrowRight, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const specialDeals = [
  {
    id: 1,
    type: 'flash',
    title: '24-Hour Flash Sale',
    description: '0% APR financing on select 2024 models',
    discount: 'Up to $5,000 off',
    validUntil: 'Tonight at midnight',
    cta: 'Claim Deal',
    urgency: 'high',
    icon: Zap,
    gradient: 'from-red-500 to-orange-500'
  },
  {
    id: 2,
    type: 'seasonal',
    title: 'End of Summer Clearance',
    description: 'Huge savings on 2023 inventory',
    discount: '$3,500 cash back',
    validUntil: 'September 15th',
    cta: 'View Deals',
    urgency: 'medium',
    icon: Percent,
    gradient: 'from-blue-500 to-purple-500'
  },
  {
    id: 3,
    type: 'loyalty',
    title: 'Loyalty Rewards Program',
    description: 'Extra benefits for returning customers',
    discount: 'Additional $1,000 off',
    validUntil: 'Limited time',
    cta: 'Join Now',
    urgency: 'low',
    icon: Gift,
    gradient: 'from-green-500 to-teal-500'
  }
];

const featuredOffers = [
  {
    id: 1,
    carModel: '2024 Lexus ES350',
    dealerName: 'Bay Area Lexus',
    originalPrice: '$45,990',
    dealPrice: '$41,490',
    savings: '$4,500',
    features: ['0.9% APR', 'Extended Warranty', 'Free Maintenance'],
    matchScore: '92%',
    reason: 'Perfect match for your reliability preference'
  },
  {
    id: 2,
    carModel: '2024 Toyota Camry Hybrid',
    dealerName: 'Metro Toyota',
    originalPrice: '$32,980',
    dealPrice: '$29,480',
    savings: '$3,500',
    features: ['$2,500 Cash Back', 'Hybrid Incentive', '60-day Return'],
    matchScore: '87%',
    reason: 'Excellent fuel efficiency and reliability'
  }
];

export default function SpecialDeals() {
  const navigate = useNavigate();

  const handleChatNow = (carModel: string, dealer: string) => {
    navigate('/chat', { state: { car: carModel, dealer: dealer, context: 'special_deal' } });
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'destructive';
      case 'medium': return 'warning';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <div className="space-y-6">
      {/* Quick Deal Alerts */}
      <Card className="automotive-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary animate-pulse" />
            <span className="gradient-text">Special Deals & Offers</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {specialDeals.map((deal) => (
              <div 
                key={deal.id}
                className={`p-4 rounded-lg bg-gradient-to-br ${deal.gradient} text-white relative overflow-hidden`}
              >
                <div className="absolute top-2 right-2">
                  <Badge variant={getUrgencyColor(deal.urgency) as any} className="text-xs">
                    {deal.urgency === 'high' ? 'URGENT' : deal.urgency === 'medium' ? 'LIMITED' : 'ONGOING'}
                  </Badge>
                </div>
                
                <deal.icon className="h-8 w-8 mb-3 opacity-90" />
                <h3 className="font-bold text-lg mb-2">{deal.title}</h3>
                <p className="text-sm opacity-90 mb-2">{deal.description}</p>
                <p className="font-bold text-xl mb-2">{deal.discount}</p>
                
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="h-4 w-4" />
                  <span className="text-sm">{deal.validUntil}</span>
                </div>
                
                <Button variant="secondary" className="w-full" size="sm">
                  {deal.cta}
                  <ArrowRight className="h-3 w-3 ml-1" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Personalized Car Offers */}
      <Card className="automotive-card">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Gift className="h-5 w-5 text-primary" />
              <span className="gradient-text">Recommended for You</span>
            </div>
            <Badge variant="default" className="animate-pulse">
              Based on your preferences
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {featuredOffers.map((offer) => (
              <div
                key={offer.id}
                className="p-4 rounded-lg border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-transparent hover:border-primary/40 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-bold text-lg">{offer.carModel}</h3>
                      <Badge variant="success" className="text-xs">
                        {offer.matchScore} match
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{offer.reason}</p>
                    <p className="text-xs text-muted-foreground">{offer.dealerName}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground line-through">{offer.originalPrice}</div>
                    <div className="text-2xl font-bold text-primary">{offer.dealPrice}</div>
                    <div className="text-sm text-success font-medium">Save {offer.savings}</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {offer.features.map((feature, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Button 
                    className="flex-1"
                    onClick={() => handleChatNow(offer.carModel, offer.dealerName)}
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Chat with Dealer
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <ArrowRight className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
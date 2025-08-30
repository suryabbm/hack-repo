import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { History, CarFront, Clock, CheckCircle, MessageSquare, ShoppingCart, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const previousSearches = [
  {
    id: 1,
    carName: '2024 Tesla Model Y',
    year: 2024,
    price: '$52,490',
    recommendation: 'Recommended',
    confidence: '89%',
    keyPoints: ['Excellent efficiency', 'High safety rating'],
    searchDate: '2 hours ago',
    status: 'available',
    dealer: 'Tesla Bay Area',
    rating: 4.9
  },
  {
    id: 2,
    carName: '2023 Toyota Camry Hybrid',
    year: 2023,
    price: '$29,980',
    recommendation: 'Good Match',
    confidence: '76%',
    keyPoints: ['Reliable', 'Fuel efficient'],
    searchDate: '1 day ago', 
    status: 'available',
    dealer: 'Metro Toyota',
    rating: 4.7
  },
  {
    id: 3,
    carName: '2022 Honda Civic',
    year: 2022,
    price: '$24,650',
    recommendation: 'Budget Option',
    confidence: '71%',
    keyPoints: ['Affordable', 'Good value'],
    searchDate: '2 days ago',
    status: 'available',
    dealer: 'Honda Plus',
    rating: 4.5
  },
  {
    id: 4,
    carName: '2024 BMW 328i',
    year: 2024,
    price: '$43,300',
    recommendation: 'Premium Choice',
    confidence: '82%',
    keyPoints: ['Luxury features', 'Performance'],
    searchDate: '3 days ago',
    status: 'limited',
    dealer: 'BMW Elite',
    rating: 4.8
  },
  {
    id: 5,
    carName: '2023 Audi A4',
    year: 2023,
    price: '$41,900',
    recommendation: 'Consider',
    confidence: '68%',
    keyPoints: ['Tech features', 'Comfort'],
    searchDate: '4 days ago',
    status: 'available',
    dealer: 'Audi Central',
    rating: 4.6
  }
];

export default function HistoryFeed() {
  const navigate = useNavigate();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'success';
      case 'limited': return 'warning';
      case 'unavailable': return 'destructive';
      default: return 'secondary';
    }
  };

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation.toLowerCase()) {
      case 'recommended': return 'success';
      case 'good match': return 'default';
      case 'premium choice': return 'default';
      case 'budget option': return 'secondary';
      case 'consider': return 'warning';
      default: return 'secondary';
    }
  };

  const handleChatNow = (carName: string, dealer: string) => {
    navigate('/chat', { state: { car: carName, dealer: dealer } });
  };

  const handleBuyNow = (carName: string) => {
    // This would typically open a purchase flow or external link
    console.log(`Buy now clicked for ${carName}`);
  };

  return (
    <Card className="automotive-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="h-5 w-5 text-primary" />
          <span className="gradient-text">Previous Searches</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {previousSearches.map((search) => (
            <div key={search.id} className="p-4 rounded-lg border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-md">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <CarFront className="h-4 w-4 text-primary" />
                    <h4 className="font-semibold text-sm">{search.carName}</h4>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg font-bold text-primary">{search.price}</span>
                    <Badge variant={getRecommendationColor(search.recommendation) as any} className="text-xs">
                      {search.recommendation}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {search.confidence} match
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                      <span>{search.dealer} ({search.rating})</span>
                    </div>
                    <Badge variant={getStatusColor(search.status) as any} className="text-xs">
                      {search.status}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {search.keyPoints.map((point, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {point}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{search.searchDate}</span>
                </div>
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    variant="default"
                    onClick={() => handleChatNow(search.carName, search.dealer)}
                    className="flex items-center gap-1"
                  >
                    <MessageSquare className="h-3 w-3" />
                    Chat Now
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleBuyNow(search.carName)}
                    className="flex items-center gap-1"
                  >
                    <ShoppingCart className="h-3 w-3" />
                    Buy Now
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
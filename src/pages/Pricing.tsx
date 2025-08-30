import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useNavigate } from 'react-router-dom';
import { 
  Check, 
  X, 
  Star, 
  Zap, 
  Shield, 
  Users, 
  BarChart3, 
  Headphones,
  Bell,
  MessageSquare,
  CreditCard,
  Building2
} from 'lucide-react';

const PricingPage = () => {
  const navigate = useNavigate();
  const [isAnnual, setIsAnnual] = useState(false);

  const pricingPlans = [
    {
      id: 'starter',
      name: 'Starter',
      tagline: 'Perfect for individual car buyers',
      icon: Star,
      price: { monthly: 0, annual: 0 },
      popular: false,
      description: 'Get started with basic car shopping assistance',
      features: [
        { name: 'Basic car recommendations', included: true },
        { name: '5 searches per month', included: true },
        { name: 'Standard market data', included: true },
        { name: 'Basic analysis reports', included: true },
        { name: 'Email support', included: true },
        { name: 'Mobile app access', included: true },
        { name: 'Advanced AI analysis', included: false },
        { name: 'Unlimited searches', included: false },
        { name: 'Real-time alerts', included: false },
        { name: 'Priority support', included: false },
        { name: 'API access', included: false }
      ],
      cta: 'Get Started Free',
      buttonVariant: 'outline' as const
    },
    {
      id: 'premium',
      name: 'Premium',
      tagline: 'Best for serious car shoppers',
      icon: Zap,
      price: { monthly: 29, annual: 299 },
      popular: true,
      description: 'Advanced AI-powered car shopping with personalized insights',
      features: [
        { name: 'Everything in Starter', included: true },
        { name: 'Unlimited searches', included: true },
        { name: 'Advanced AI analysis with Honcho memory', included: true },
        { name: 'Personalized recommendations', included: true },
        { name: 'Real-time market alerts', included: true },
        { name: 'Price drop notifications', included: true },
        { name: 'Dealer negotiation insights', included: true },
        { name: 'Priority chat support', included: true },
        { name: 'Advanced filtering & comparisons', included: true },
        { name: 'Custom report generation', included: true },
        { name: 'API access', included: false }
      ],
      cta: 'Start Premium',
      buttonVariant: 'default' as const
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      tagline: 'For families and businesses',
      icon: Building2,
      price: { monthly: 99, annual: 999 },
      popular: false,
      description: 'Complete solution with team features and custom integrations',
      features: [
        { name: 'Everything in Premium', included: true },
        { name: 'Up to 5 family members', included: true },
        { name: 'Dedicated account manager', included: true },
        { name: 'Custom integrations', included: true },
        { name: 'API access & webhooks', included: true },
        { name: 'Advanced analytics dashboard', included: true },
        { name: 'White-label options', included: true },
        { name: 'Custom reporting', included: true },
        { name: 'Phone support', included: true },
        { name: 'SLA guarantee', included: true },
        { name: 'Custom data exports', included: true }
      ],
      cta: 'Contact Sales',
      buttonVariant: 'outline' as const
    }
  ];

  const handlePlanSelect = (planId: string, planName: string) => {
    if (planId === 'enterprise') {
      // Handle enterprise contact - could still require login for contact form
      navigate('/login', { state: { plan: planName, isEnterprise: true } });
    } else if (planId === 'starter') {
      // Free plan - still require login for account creation
      navigate('/login', { state: { plan: planName, isFree: true } });
    } else {
      // Premium plan - redirect to login for payment
      navigate('/login', { state: { plan: planName, requiresPayment: true } });
    }
  };

  const getSavingsPercentage = (monthly: number, annual: number) => {
    if (monthly === 0 || annual === 0) return 0;
    return Math.round(((monthly * 12 - annual) / (monthly * 12)) * 100);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold gradient-text mb-4">
          Choose Your Car Shopping Plan
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          From basic recommendations to enterprise-grade solutions, find the perfect plan for your car buying journey
        </p>
        
        {/* Annual/Monthly Toggle */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <span className={`text-sm ${!isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}>
            Monthly
          </span>
          <Switch 
            checked={isAnnual} 
            onCheckedChange={setIsAnnual}
            className="data-[state=checked]:bg-primary"
          />
          <span className={`text-sm ${isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}>
            Annual
          </span>
          {isAnnual && (
            <Badge variant="secondary" className="ml-2 animate-pulse">
              Save up to 17%
            </Badge>
          )}
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {pricingPlans.map((plan) => {
          const currentPrice = isAnnual ? plan.price.annual : plan.price.monthly;
          const savings = getSavingsPercentage(plan.price.monthly, plan.price.annual);
          
          return (
            <Card 
              key={plan.id}
              className={`relative automotive-card ${plan.popular ? 'border-primary border-2 shadow-lg' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-6 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-4">
                <div className="flex justify-center mb-4">
                  <div className={`p-3 rounded-full ${plan.popular ? 'bg-primary/10' : 'bg-muted'}`}>
                    <plan.icon className={`h-8 w-8 ${plan.popular ? 'text-primary' : 'text-muted-foreground'}`} />
                  </div>
                </div>
                
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <p className="text-sm text-muted-foreground mb-4">{plan.tagline}</p>
                
                <div className="mb-4">
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-4xl font-bold text-primary">
                      ${currentPrice}
                    </span>
                    <span className="text-muted-foreground">
                      {plan.price.monthly === 0 ? '' : isAnnual ? '/year' : '/month'}
                    </span>
                  </div>
                  
                  {isAnnual && plan.price.monthly > 0 && savings > 0 && (
                    <div className="mt-2">
                      <span className="text-sm text-muted-foreground line-through">
                        ${plan.price.monthly * 12}/year
                      </span>
                      <Badge variant="success" className="ml-2 text-xs">
                        Save {savings}%
                      </Badge>
                    </div>
                  )}
                </div>
                
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </CardHeader>
              
              <CardContent className="pt-0">
                <Button 
                  className="w-full mb-6" 
                  variant={plan.buttonVariant}
                  size="lg"
                  onClick={() => handlePlanSelect(plan.id, plan.name)}
                >
                  {plan.cta}
                </Button>
                
                <div className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      {feature.included ? (
                        <Check className="h-4 w-4 text-success flex-shrink-0" />
                      ) : (
                        <X className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      )}
                      <span className={`text-sm ${feature.included ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Feature Comparison Table */}
      <Card className="automotive-card mb-12">
        <CardHeader>
          <CardTitle className="text-center">
            <BarChart3 className="h-6 w-6 inline mr-2" />
            Feature Comparison
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 pr-6">Features</th>
                  <th className="text-center py-4 px-4 min-w-[120px]">Starter</th>
                  <th className="text-center py-4 px-4 min-w-[120px] bg-primary/5 rounded-t-lg">
                    Premium
                    <Badge className="ml-1 text-xs">Popular</Badge>
                  </th>
                  <th className="text-center py-4 pl-4 min-w-[120px]">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 pr-6 font-medium">Monthly searches</td>
                  <td className="text-center py-3 px-4">5</td>
                  <td className="text-center py-3 px-4 bg-primary/5">Unlimited</td>
                  <td className="text-center py-3 pl-4">Unlimited</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 pr-6 font-medium">AI-powered analysis</td>
                  <td className="text-center py-3 px-4">Basic</td>
                  <td className="text-center py-3 px-4 bg-primary/5">Advanced</td>
                  <td className="text-center py-3 pl-4">Advanced</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 pr-6 font-medium">Team members</td>
                  <td className="text-center py-3 px-4">1</td>
                  <td className="text-center py-3 px-4 bg-primary/5">1</td>
                  <td className="text-center py-3 pl-4">5</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 pr-6 font-medium">Support</td>
                  <td className="text-center py-3 px-4">Email</td>
                  <td className="text-center py-3 px-4 bg-primary/5">Priority Chat</td>
                  <td className="text-center py-3 pl-4">Phone + Dedicated</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 pr-6 font-medium">API Access</td>
                  <td className="text-center py-3 px-4"><X className="h-4 w-4 text-muted-foreground mx-auto" /></td>
                  <td className="text-center py-3 px-4 bg-primary/5"><X className="h-4 w-4 text-muted-foreground mx-auto" /></td>
                  <td className="text-center py-3 pl-4"><Check className="h-4 w-4 text-success mx-auto" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* FAQ Section */}
      <Card className="automotive-card">
        <CardHeader>
          <CardTitle className="text-center">
            <MessageSquare className="h-6 w-6 inline mr-2" />
            Frequently Asked Questions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">Can I change plans anytime?</h4>
              <p className="text-sm text-muted-foreground">
                Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately with prorated billing.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">What payment methods do you accept?</h4>
              <p className="text-sm text-muted-foreground">
                We accept all major credit cards, PayPal, and bank transfers for Enterprise plans.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Is there a free trial?</h4>
              <p className="text-sm text-muted-foreground">
                Yes! Premium plan includes a 14-day free trial. No credit card required to start.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Do you offer refunds?</h4>
              <p className="text-sm text-muted-foreground">
                We offer a 30-day money-back guarantee for all paid plans. No questions asked.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PricingPage;
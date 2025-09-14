import { useState } from 'react';
import { PaymentDetails } from '../payment/PaymentProcessing';

export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  features: string[];
  monthlyPrice: number;
  annualPrice: number;
  paypalPlanIdMonthly?: string;
  paypalPlanIdAnnual?: string;
  popular?: boolean;
  color?: string;
}

export interface Subscription {
  id: string;
  userId: string;
  planId: string;
  status: 'active' | 'canceled' | 'expired' | 'trial';
  startDate: string;
  endDate: string;
  billingCycle: 'monthly' | 'annual';
  autoRenew: boolean;
  paymentMethod: 'paypal' | 'credit_card' | 'bank_transfer';
  paymentDetails?: PaymentDetails;
}

interface SubscriptionSelectorProps {
  onSelectPlan: (plan: SubscriptionPlan, billingCycle: 'monthly' | 'annual') => void;
  onStartTrial: (plan: SubscriptionPlan) => void;
  selectedPlanId?: string;
  selectedBillingCycle?: 'monthly' | 'annual';
}

export default function SubscriptionSelector({ 
  onSelectPlan, 
  onStartTrial,
  selectedPlanId,
  selectedBillingCycle = 'monthly'
}: SubscriptionSelectorProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>(selectedBillingCycle);
  const [plans] = useState<SubscriptionPlan[]>([
    {
      id: 'basic',
      name: 'Basic',
      description: 'Perfect for individuals and small businesses just getting started with social media.',
      features: [
        'Schedule posts on Facebook, TikTok, and Instagram',
        'Schedule up to 30 posts per month',
        'Content calendar',
        'AI content generation (25/month)',
        'Music & Noisemaker (100+ copyright-free tracks)',
        'Basic analytics',
        'Access to 100+ templates',
        'Single user account',
        'Email support'
      ],
      monthlyPrice: 9.99,
      annualPrice: 77.99, // 35% off annual price (9.99 * 12 * 0.65)
      paypalPlanIdMonthly: 'P-BASIC_MONTHLY',
      paypalPlanIdAnnual: 'P-BASIC_ANNUAL',
      color: '#00C2A3'
    },
    {
      id: 'pro',
      name: 'Pro',
      description: 'Ideal for growing businesses and content creators who need more advanced features.',
      features: [
        'Access to 35 social media platforms',
        'Schedule unlimited posts',
        'Advanced content calendar',
        'Unlimited AI content generation',
        'Premium Music & Noisemaker (500+ copyright-free tracks)',
        'Advanced analytics and reporting',
        'Access to 500+ templates',
        'Up to 3 user accounts',
        'Priority email support'
      ],
      monthlyPrice: 19.99,
      annualPrice: 155.99, // 35% off annual price (19.99 * 12 * 0.65)
      paypalPlanIdMonthly: 'P-PRO_MONTHLY',
      paypalPlanIdAnnual: 'P-PRO_ANNUAL',
      popular: true,
      color: '#8A4FFF'
    }
  ]);
  
  const handleSelectPlan = (plan: SubscriptionPlan) => {
    onSelectPlan(plan, billingCycle);
  };
  
  const handleStartTrial = (plan: SubscriptionPlan) => {
    onStartTrial(plan);
  };
  
  const getAnnualSavings = (plan: SubscriptionPlan) => {
    const monthlyCost = plan.monthlyPrice * 12;
    const annualCost = plan.annualPrice;
    const savings = monthlyCost - annualCost;
    const savingsPercentage = (savings / monthlyCost) * 100;
    
    return {
      amount: savings.toFixed(2),
      percentage: Math.round(savingsPercentage)
    };
  };
  
  return (
    <div className="subscription-selector">
      <div className="flex justify-center mb-8">
        <div className="inline-flex items-center p-1 bg-gray-100 rounded-lg">
          <button
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              billingCycle === 'monthly' 
                ? 'bg-white text-gray-800 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setBillingCycle('monthly')}
          >
            Monthly
          </button>
          <button
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              billingCycle === 'annual' 
                ? 'bg-white text-gray-800 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setBillingCycle('annual')}
          >
            Annual <span className="text-green-500 text-xs font-bold">Save 35%</span>
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {plans.map((plan) => {
          const isSelected = selectedPlanId === plan.id;
          const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice;
          const savings = getAnnualSavings(plan);
          
          return (
            <div 
              key={plan.id}
              className={`border rounded-lg overflow-hidden transition-all ${
                isSelected 
                  ? `border-2 border-${plan.color} shadow-lg` 
                  : 'border-gray-200 hover:shadow-md'
              }`}
            >
              {plan.popular && (
                <div className="bg-[#8A4FFF] text-white text-center py-2 text-sm font-medium">
                  Most Popular
                </div>
              )}
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2" style={{ color: plan.color }}>{plan.name}</h3>
                <p className="text-gray-600 mb-4 h-12">{plan.description}</p>
                
                <div className="mb-6">
                  <span className="text-3xl font-bold">${price.toFixed(2)}</span>
                  <span className="text-gray-500">/{billingCycle === 'monthly' ? 'month' : 'year'}</span>
                  
                  {billingCycle === 'annual' && (
                    <div className="text-green-500 text-sm mt-1">
                      Save ${savings.amount} (35%) with annual billing
                    </div>
                  )}
                </div>
                
                <div className="flex flex-col space-y-3 mb-6">
                  <button
                    className={`w-full py-2 px-4 rounded-md text-white font-medium ${
                      isSelected 
                        ? `bg-${plan.color} hover:bg-opacity-90` 
                        : `bg-${plan.color} hover:bg-opacity-90`
                    }`}
                    style={{ backgroundColor: plan.color }}
                    onClick={() => handleSelectPlan(plan)}
                  >
                    {isSelected ? 'Selected' : `Get ${plan.name} Plan`}
                  </button>
                  
                  <button
                    className="w-full py-2 px-4 rounded-md text-[#8A4FFF] font-medium border border-[#8A4FFF] hover:bg-[#8A4FFF] hover:bg-opacity-10 transition-colors"
                    onClick={() => handleStartTrial(plan)}
                  >
                    Start 7-Day Free Trial
                  </button>
                </div>
                
                <div className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <div className="flex-shrink-0 h-5 w-5 text-green-500">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="ml-2 text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-8 text-center">
        <div className="inline-block bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-2xl">
          <p className="text-blue-800 font-medium">
            <i className="fas fa-info-circle mr-2"></i>
            All plans include a 7-day free trial. No credit card required to start your trial.
          </p>
        </div>
      </div>
    </div>
  );
}

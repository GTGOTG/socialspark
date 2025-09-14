import { useState, useEffect } from 'react';
import { SubscriptionPlan } from '../subscription/SubscriptionSelector';
import PaymentProcessing, { PaymentDetails } from '../payment/PaymentProcessing';

interface CheckoutProps {
  plan?: SubscriptionPlan;
  billingCycle?: 'monthly' | 'annual';
  productId?: string;
  productTitle?: string;
  productPrice?: number;
  onSuccess: (details: PaymentDetails) => void;
  onCancel: () => void;
  onError: (error: any) => void;
}

export default function Checkout({
  plan,
  billingCycle = 'monthly',
  productId,
  productTitle,
  productPrice,
  onSuccess,
  onCancel,
  onError
}: CheckoutProps) {
  const [isSubscription, setIsSubscription] = useState(!!plan);
  const [amount, setAmount] = useState(0);
  const [description, setDescription] = useState('');
  const [subscriptionPlanId, setSubscriptionPlanId] = useState<string | undefined>(undefined);
  
  useEffect(() => {
    if (plan) {
      // This is a subscription checkout
      setIsSubscription(true);
      setAmount(billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice);
      setDescription(`MySocialSpark ${plan.name} Plan - ${billingCycle === 'monthly' ? 'Monthly' : 'Annual'} Subscription`);
      setSubscriptionPlanId(billingCycle === 'monthly' ? plan.paypalPlanIdMonthly : plan.paypalPlanIdAnnual);
    } else if (productId && productTitle && productPrice) {
      // This is a product checkout
      setIsSubscription(false);
      setAmount(productPrice);
      setDescription(`MySocialSpark Purchase: ${productTitle}`);
    }
  }, [plan, billingCycle, productId, productTitle, productPrice]);
  
  const handlePaymentSuccess = (details: PaymentDetails) => {
    // Add additional metadata based on what's being purchased
    if (isSubscription && plan) {
      details.metadata = {
        ...details.metadata,
        planId: plan.id,
        planName: plan.name,
        billingCycle: billingCycle,
        isSubscription: true
      };
    } else if (productId) {
      details.metadata = {
        ...details.metadata,
        productId: productId,
        productTitle: productTitle,
        isSubscription: false
      };
    }
    
    onSuccess(details);
  };
  
  return (
    <div className="checkout-container bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold mb-6">Complete Your Purchase</h2>
      
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex justify-between mb-2">
          <span className="font-medium">
            {isSubscription 
              ? `${plan?.name} Plan` 
              : productTitle}
          </span>
          <span>${amount.toFixed(2)}</span>
        </div>
        
        {isSubscription && (
          <div className="text-sm text-gray-500 mb-4">
            {billingCycle === 'monthly' ? 'Monthly billing' : 'Annual billing (25% savings)'}
          </div>
        )}
        
        <div className="border-t border-gray-200 pt-4 flex justify-between">
          <span className="font-medium">Total</span>
          <span className="font-bold">${amount.toFixed(2)}</span>
        </div>
      </div>
      
      <PaymentProcessing
        amount={amount}
        description={description}
        onSuccess={handlePaymentSuccess}
        onError={onError}
        onCancel={onCancel}
        isSubscription={isSubscription}
        subscriptionPlanId={subscriptionPlanId}
        billingCycle={billingCycle}
      />
    </div>
  );
}

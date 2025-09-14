import { useState } from 'react';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import { SubscriptionTier } from '../admin/SubscriptionManager';

interface PaymentProcessorProps {
  selectedTier: SubscriptionTier;
  billingCycle: 'monthly' | 'annual';
  onSuccess: (details: any) => void;
  onCancel: () => void;
}

export default function PaymentProcessor({ 
  selectedTier, 
  billingCycle, 
  onSuccess, 
  onCancel 
}: PaymentProcessorProps) {
  const [paymentError, setPaymentError] = useState<string | null>(null);
  
  // Calculate the amount based on the selected tier and billing cycle
  const amount = billingCycle === 'monthly' 
    ? selectedTier.monthlyPrice 
    : selectedTier.annualPrice;
  
  // PayPal initial options
  const initialOptions = {
    "client-id": "test", // Replace with actual client ID in production
    currency: "USD",
    intent: "subscription"
  };
  
  // Create order for one-time payments
  // Create order for one-time payments
  const createOrder = (_: any, actions: any) => {
    return actions.order.create({
      purchase_units: [
        {
          description: `${selectedTier.name} Plan - ${billingCycle === 'monthly' ? 'Monthly' : 'Annual'} Subscription`,
          amount: {
            currency_code: "USD",
            value: amount.toString()
          }
        }
      ],
      application_context: {
        shipping_preference: "NO_SHIPPING"
      }
    });
  };
  
  // Handle approval for one-time payments
  const onApprove = (data: any, actions: any) => {
    return actions.order.capture().then((details: any) => {
      setPaymentError(null);
      onSuccess(details);
    });
  };
  
  // Handle errors
  const onError = (err: any) => {
    setPaymentError("An error occurred with your payment. Please try again.");
    console.error("PayPal error:", err);
  };
  
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-xl font-semibold mb-4">Complete Your Purchase</h3>
      
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex justify-between mb-2">
          <span className="font-medium">{selectedTier.name} Plan</span>
          <span>${amount.toFixed(2)}</span>
        </div>
        <div className="text-sm text-gray-500 mb-4">
          {billingCycle === 'monthly' ? 'Monthly billing' : 'Annual billing (25% savings)'}
        </div>
        
        <div className="border-t border-gray-200 pt-4 flex justify-between">
          <span className="font-medium">Total</span>
          <span className="font-bold">${amount.toFixed(2)}</span>
        </div>
      </div>
      
      {paymentError && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">
          {paymentError}
        </div>
      )}
      
      <div className="mb-6">
        <PayPalScriptProvider options={{
          clientId: 'test',
          currency: 'USD',
          intent: 'capture'
        }}>
          <PayPalButtons
            style={{ layout: "vertical" }}
            createOrder={createOrder}
            onApprove={onApprove}
            onError={onError}
            onCancel={onCancel}
          />
        </PayPalScriptProvider>
      </div>
      
      <div className="text-center text-sm text-gray-500">
        <p>By completing this purchase, you agree to our <a href="#" className="text-[#8A4FFF]">Terms of Service</a> and <a href="#" className="text-[#8A4FFF]">Privacy Policy</a>.</p>
        <p className="mt-2">Need help? <a href="#" className="text-[#8A4FFF]">Contact our support team</a>.</p>
      </div>
    </div>
  );
}

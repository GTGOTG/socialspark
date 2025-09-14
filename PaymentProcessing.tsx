import { useState, useEffect } from 'react';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';

export interface PaymentDetails {
  id: string;
  date: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  method: 'paypal' | 'credit_card' | 'bank_transfer';
  description: string;
  customer: {
    id: string;
    name: string;
    email: string;
  };
  metadata?: Record<string, any>;
}

interface PaymentProcessingProps {
  amount: number;
  currency?: string;
  description: string;
  onSuccess: (details: PaymentDetails) => void;
  onError: (error: any) => void;
  onCancel: () => void;
  buttonText?: string;
  showSpinner?: boolean;
  isSubscription?: boolean;
  subscriptionPlanId?: string;
  billingCycle?: 'monthly' | 'annual';
}

export default function PaymentProcessing({
  amount,
  currency = 'USD',
  description,
  onSuccess,
  onError,
  onCancel,
  buttonText = 'Pay Now',
  showSpinner = true,
  isSubscription = false,
  subscriptionPlanId,
  billingCycle = 'monthly'
}: PaymentProcessingProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // PayPal initial options
  const initialOptions = {
    "client-id": "test", // Replace with actual client ID in production
    currency: currency,
    intent: isSubscription ? "subscription" : "capture"
  };
  
  // Create order for one-time payments
  // Function parameters simplified to avoid unused variable warnings
  const createOrder = (_: any, actions: any) => {
    setIsProcessing(true);
    setError(null);
    
    return actions.order.create({
      purchase_units: [
        {
          description: description,
          amount: {
            currency_code: currency,
            value: amount.toFixed(2)
          }
        }
      ],
      application_context: {
        shipping_preference: "NO_SHIPPING"
      }
    });
  };
  
  // Create subscription for recurring payments
  // Create subscription for recurring payments
  const createSubscription = (_: any, actions: any) => {
    setIsProcessing(true);
    setError(null);
    
    // In a real implementation, you would use actual plan IDs from PayPal
    // For this example, we're using a placeholder
    const planId = subscriptionPlanId || (billingCycle === 'monthly' ? 'P-MONTHLY_PLAN_ID' : 'P-ANNUAL_PLAN_ID');
    
    return actions.subscription.create({
      plan_id: planId,
      application_context: {
        shipping_preference: "NO_SHIPPING"
      }
    });
  };
  
  // Handle approval for one-time payments
  // Handle successful payment
  const onApprove = (_: any, actions: any) => {
    return actions.order.capture().then((details: any) => {
      setIsProcessing(false);
      
      const paymentDetails: PaymentDetails = {
        id: details.id,
        date: new Date().toISOString(),
        amount: parseFloat(details.purchase_units[0].amount.value),
        currency: details.purchase_units[0].amount.currency_code,
        status: 'completed',
        method: 'paypal',
        description: description,
        customer: {
          id: details.payer.payer_id,
          name: `${details.payer.name.given_name} ${details.payer.name.surname}`,
          email: details.payer.email_address
        },
        metadata: {
          paypalOrderId: details.id,
          paypalPayerId: details.payer.payer_id
        }
      };
      
      onSuccess(paymentDetails);
    });
  };
  
  // Handle approval for subscriptions
  const onApproveSubscription = (data: any) => {
    setIsProcessing(false);
    
    const paymentDetails: PaymentDetails = {
      id: data.subscriptionID,
      date: new Date().toISOString(),
      amount: amount,
      currency: currency,
      status: 'completed',
      method: 'paypal',
      description: `${description} - ${billingCycle} subscription`,
      customer: {
        id: 'subscription_customer',
        name: 'Subscription Customer',
        email: 'customer@example.com' // In a real app, you'd get this from the PayPal response
      },
      metadata: {
        paypalSubscriptionId: data.subscriptionID,
        billingCycle: billingCycle,
        isSubscription: true
      }
    };
    
    onSuccess(paymentDetails);
  };
  
  // Handle errors
  const handleError = (err: any) => {
    setIsProcessing(false);
    setError("An error occurred with your payment. Please try again.");
    console.error("PayPal error:", err);
    onError(err);
  };
  
  // Handle cancellation
  const handleCancel = () => {
    setIsProcessing(false);
    setError(null);
    onCancel();
  };
  
  return (
    <div className="payment-processor">
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">
          {error}
        </div>
      )}
      
      <PayPalScriptProvider options={{
        clientId: 'test',
        currency: 'USD',
        intent: 'capture'
      }}>
        {showSpinner && isProcessing && (
          <div className="flex justify-center items-center py-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#8A4FFF]"></div>
            <span className="ml-2 text-gray-600">Processing payment...</span>
          </div>
        )}
        
        <div className={isProcessing ? 'opacity-50 pointer-events-none' : ''}>
          <PayPalButtons
            style={{ 
              layout: "vertical",
              color: "blue",
              shape: "rect",
              label: "pay"
            }}
            disabled={isProcessing}
            forceReRender={[amount, currency, description, isSubscription, billingCycle]}
            createOrder={isSubscription ? undefined : createOrder}
            createSubscription={isSubscription ? createSubscription : undefined}
            onApprove={isSubscription ? onApproveSubscription : onApprove}
            onError={handleError}
            onCancel={handleCancel}
          />
        </div>
      </PayPalScriptProvider>
      
      <div className="mt-4 text-center text-xs text-gray-500">
        <p>Secure payment processing by PayPal</p>
        <p className="mt-1">By completing this payment, you agree to our <a href="#" className="text-[#8A4FFF]">Terms of Service</a> and <a href="#" className="text-[#8A4FFF]">Privacy Policy</a>.</p>
      </div>
    </div>
  );
}

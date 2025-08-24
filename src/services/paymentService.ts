import Stripe from 'stripe';

const stripe = new Stripe('your-stripe-key', { apiVersion: '2020-08-27' });

// Payment business logic
export const createCustomer = async (email: string) => {
  try {
    const customer = await stripe.customers.create({ email });
    return customer.id;
  } catch (error) {
    console.error('PaymentService: Error creating customer', error);
    throw new Error('Internal server error');
  }
};

export const processPayment = async (customerId: string, amount: number) => {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'usd',
      customer: customerId
    });
    return paymentIntent.id;
  } catch (error) {
    console.error('PaymentService: Error processing payment', error);
    throw new Error('Internal server error');
  }
};
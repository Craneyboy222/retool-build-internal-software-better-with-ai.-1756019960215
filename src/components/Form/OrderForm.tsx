import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input, Select, Alert } from '../UIComponents';

const OrderSchema = z.object({
  customerName: z.string().min(1),
  address: z.string().min(1),
  product: z.string().min(1),
  quantity: z.number().positive()
});

type OrderData = z.infer<typeof OrderSchema>;

const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<OrderData>({
    resolver: zodResolver(OrderSchema)
  });
  const onSubmit = async (data: OrderData) => {
    // Order submission logic
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Order Form">
      <Input label="Customer Name" {...register('customerName')} error={errors.customerName?.message} required aria-required="true" />
      <Input label="Address" {...register('address')} error={errors.address?.message} required aria-required="true" />
      <Select label="Product" {...register('product')} error={errors.product?.message} required aria-required="true">
        {/* Options should be dynamically populated */}
        <option value="">Select a product</option>
      </Select>
      <Input label="Quantity" type="number" {...register('quantity')} error={errors.quantity?.message} required aria-required="true" />
      <Button type="submit" disabled={isSubmitting}>Place Order</Button>
    </form>
  );
};

export default OrderForm;

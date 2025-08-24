import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input, Textarea, Alert } from '../UIComponents';

const ProductSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  price: z.number().positive(),
  category: z.string().min(1)
});

type ProductData = z.infer<typeof ProductSchema>;

const ProductForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProductData>({
    resolver: zodResolver(ProductSchema)
  });
  const onSubmit = async (data: ProductData) => {
    // Product submission logic
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Product Form">
      <Input label="Product Name" {...register('name')} error={errors.name?.message} required aria-required="true" />
      <Textarea label="Description" {...register('description')} error={errors.description?.message} required aria-required="true" />
      <Input label="Price" type="number" {...register('price')} error={errors.price?.message} required aria-required="true" />
      <Input label="Category" {...register('category')} error={errors.category?.message} required aria-required="true" />
      <Button type="submit" disabled={isSubmitting}>Save Product</Button>
    </form>
  );
};

export default ProductForm;

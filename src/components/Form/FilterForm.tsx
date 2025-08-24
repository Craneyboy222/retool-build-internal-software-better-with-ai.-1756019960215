import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, Input, Select } from '../UIComponents';

const FilterForm: React.FC = () => {
  const { register, handleSubmit } = useForm();
  const onSubmit = (data: { category: string; priceRange: string }) => {
    // Filter logic
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Filter Form">
      <Select label="Category" {...register('category')} aria-required="true">
        <option value="">All</option>
        <option value="electronics">Electronics</option>
        <option value="books">Books</option>
      </Select>
      <Select label="Price Range" {...register('priceRange')} aria-required="true">
        <option value="">Any</option>
        <option value="0-50">$0 - $50</option>
        <option value="51-100">$51 - $100</option>
      </Select>
      <Button type="submit">Apply Filters</Button>
    </form>
  );
};

export default FilterForm;

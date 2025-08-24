import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, Input } from '../UIComponents';

const SearchForm: React.FC = () => {
  const { register, handleSubmit } = useForm();
  const onSubmit = (data: { query: string }) => {
    // Search logic
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Search Form">
      <Input label="Search" {...register('query')} aria-required="true" />
      <Button type="submit">Search</Button>
    </form>
  );
};

export default SearchForm;

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input, Alert } from '../UIComponents';

const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  confirmPassword: z.string().min(6)
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type RegisterData = z.infer<typeof RegisterSchema>;

const RegisterForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterData>({
    resolver: zodResolver(RegisterSchema)
  });
  const onSubmit = async (data: RegisterData) => {
    // Registration logic
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Register Form">
      <Input label="Email" {...register('email')} error={errors.email?.message} required aria-required="true" />
      <Input label="Password" type="password" {...register('password')} error={errors.password?.message} required aria-required="true" />
      <Input label="Confirm Password" type="password" {...register('confirmPassword')} error={errors.confirmPassword?.message} required aria-required="true" />
      <Button type="submit" disabled={isSubmitting}>Register</Button>
    </form>
  );
};

export default RegisterForm;

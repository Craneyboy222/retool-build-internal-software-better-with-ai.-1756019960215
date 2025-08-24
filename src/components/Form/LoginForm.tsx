import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useHistory } from 'react-router-dom';
import { Button, Input, Alert } from '../UIComponents';

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

type LoginData = z.infer<typeof LoginSchema>;

const LoginForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginData>({
    resolver: zodResolver(LoginSchema)
  });
  const history = useHistory();
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (data: LoginData) => {
    try {
      // test API Call
      await new Promise(resolve => setTimeout(resolve, 1000));
      // On success
      history.push('/dashboard');
    } catch (err) {
      setError('Login failed');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Login Form">
      {error && <Alert type="error" message={error} />}
      <Input label="Email" {...register('email')} error={errors.email?.message} required aria-required="true" />
      <Input label="Password" type="password" {...register('password')} error={errors.password?.message} required aria-required="true" />
      <Button type="submit" disabled={isSubmitting}>Login</Button>
    </form>
  );
};

export default LoginForm;

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input, Alert } from '../UIComponents';

const ProfileSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  role: z.string().min(1)
});

type ProfileData = z.infer<typeof ProfileSchema>;

const ProfileForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProfileData>({
    resolver: zodResolver(ProfileSchema)
  });
  const onSubmit = async (data: ProfileData) => {
    // Profile update logic
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Profile Form">
      <Input label="Name" {...register('name')} error={errors.name?.message} required aria-required="true" />
      <Input label="Email" {...register('email')} error={errors.email?.message} required aria-required="true" />
      <Input label="Role" {...register('role')} error={errors.role?.message} required aria-required="true" />
      <Button type="submit" disabled={isSubmitting}>Update Profile</Button>
    </form>
  );
};

export default ProfileForm;

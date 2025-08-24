import React from 'react';
import { useForm } from 'react-hook-form';

interface ProfileForm {
  name: string;
  email: string;
}

const Profile: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<ProfileForm>();

  const onSubmit = (data: ProfileForm) => {
    console.log(data);
    alert('Profile updated successfully');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-4">Profile</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input type="text" {...register('name', { required: 'Name is required' })} className="mt-1 p-2 border rounded w-full" />
          {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input type="email" {...register('email', { required: 'Email is required' })} className="mt-1 p-2 border rounded w-full" />
          {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}
        </div>
        <button type="submit" className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Update Profile</button>
      </form>
    </div>
  );
};

export default Profile;
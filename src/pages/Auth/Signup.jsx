import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { signupSchema } from '../../utils/validationSchemas';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { HiOutlineUser, HiOutlineMail, HiOutlineLockClosed } from 'react-icons/hi';

const Signup = () => {
  const { signup, loading, error, clearError, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    }
  });

  useEffect(() => {
    return () => clearError();
  }, [clearError]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = async (data) => {
    const result = await signup(data.name, data.email, data.password);
    if (signupUser.fulfilled.match(result)) {
      navigate('/', { replace: true });
    }
  };

  return (
    <div className="bg-white dark:bg-dark-card border border-gray-150 dark:border-dark-border rounded-3xl p-8 sm:p-10 shadow-sm transition-all duration-300">
      <div className="text-center lg:text-left mb-6">
        <h2 className="text-2xl font-extrabold font-display text-gray-950 dark:text-gray-50">
          Create Account
        </h2>
        <p className="text-xs text-gray-500 mt-1.5 font-medium">
          Sign up to track orders and save your wishlist.
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3.5 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 text-xs font-semibold text-red-650 dark:text-red-400 rounded-xl">
          {error}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Your Full Name"
          type="text"
          placeholder="e.g. Jane Doe"
          icon={HiOutlineUser}
          error={errors.name}
          {...register('name')}
        />

        <Input
          label="Email Address"
          type="email"
          placeholder="e.g. jane@example.com"
          icon={HiOutlineMail}
          error={errors.email}
          {...register('email')}
        />

        <Input
          label="Password"
          type="password"
          placeholder="Min 6 characters"
          icon={HiOutlineLockClosed}
          error={errors.password}
          {...register('password')}
        />

        <Input
          label="Confirm Password"
          type="password"
          placeholder="Repeat password"
          icon={HiOutlineLockClosed}
          error={errors.confirmPassword}
          {...register('confirmPassword')}
        />

        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            fullWidth
            size="lg"
            isLoading={loading}
          >
            Create Account
          </Button>
        </div>
      </form>

      <p className="mt-6 text-center text-xs text-gray-550 dark:text-gray-400 font-medium">
        Already have an account?{' '}
        <Link to="/login" className="text-blue-600 dark:text-blue-400 font-bold hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  );
};

import { signupUser } from '../../features/auth/authSlice';

export default Signup;

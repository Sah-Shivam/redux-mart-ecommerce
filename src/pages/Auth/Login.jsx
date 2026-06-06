import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { loginSchema } from '../../utils/validationSchemas';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { HiOutlineMail, HiOutlineLockClosed } from 'react-icons/hi';

const Login = () => {
  const { login, loading, error, clearError, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';
  const successMessage = location.state?.successMessage;

  // React Hook Form Configuration
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  });

  // Clear errors when navigating away
  useEffect(() => {
    return () => clearError();
  }, [clearError]);

  // Navigate if already logged in
  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  const onSubmit = async (data) => {
    const result = await login(data.email, data.password);
    if (loginUser.fulfilled.match(result)) {
      navigate(from, { replace: true });
    }
  };

  return (
    <div className="bg-white border border-gray-150 rounded-3xl p-8 sm:p-10 shadow-sm transition-all duration-300">
      <div className="text-center lg:text-left mb-6">
        <h2 className="text-2xl font-extrabold font-display text-gray-950">
          Welcome Back
        </h2>
        <p className="text-xs text-gray-500 mt-1.5 font-medium">
          Enter your email and password to log in.
        </p>
      </div>

      {/* Success Messages (like Logout Toast) */}
      {successMessage && (
        <div className="mb-4 p-3.5 bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-650 rounded-xl animate-fadeIn">
          {successMessage}
        </div>
      )}

      {/* API Error Messages */}
      {error && (
        <div className="mb-4 p-3.5 bg-red-50 border border-red-200 text-xs font-semibold text-red-650 rounded-xl">
          {error}
        </div>
      )}

      {/* Demo Credentials Alert */}
      <div className="mb-5 p-3.5 bg-blue-50/50 dark:bg-blue-950/10 border border-blue-100 dark:border-blue-900/20 text-2xs font-semibold text-blue-700 dark:text-blue-300 rounded-xl leading-relaxed">
        <span className="font-extrabold uppercase block mb-1">Demo Account Credentials:</span>
        Email: <span className="underline select-all">jane@example.com</span> <br />
        Password: <span className="underline select-all">password123</span>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
          placeholder="••••••••"
          icon={HiOutlineLockClosed}
          error={errors.password}
          {...register('password')}
        />

        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            fullWidth
            size="lg"
            isLoading={loading}
          >
            Sign In
          </Button>
        </div>
      </form>

      {/* Footer Info */}
      <p className="mt-6 text-center text-xs text-gray-550 dark:text-gray-400 font-medium">
        Don&apos;t have an account?{' '}
        <Link to="/signup" className="text-blue-600 dark:text-blue-400 font-bold hover:underline">
          Create Account
        </Link>
      </p>
    </div>
  );
};

// Import loginUser thunk for direct matching
import { loginUser } from '../../features/auth/authSlice';

export default Login;

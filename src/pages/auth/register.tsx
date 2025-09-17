import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input, PasswordInput } from '../../components/inputs';
import { Button } from '../../components/buttons';
import { registerSchema, type RegisterFormData } from '../../schemas/auth';

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      // Note: DummyJSON doesn't have a register endpoint, so this is a placeholder
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('Registration successful! Please login.');
    } catch (err) {
      setError('root', { message: 'Registration failed' });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-indigo-100">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-2xl border border-purple-100">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
            <span className="text-white font-bold text-xl">P</span>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">project.setup</h1>
          <p className="mt-2 text-gray-600">Create your account</p>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            label="Username"
            icon="user"
            {...register('username')}
            error={errors.username?.message}
          />
          
          <Input
            label="Email"
            type="email"
            icon="mail"
            {...register('email')}
            error={errors.email?.message}
          />
          
          <PasswordInput
            label="Password"
            {...register('password')}
            error={errors.password?.message}
          />
          
          <PasswordInput
            label="Confirm Password"
            {...register('confirmPassword')}
            error={errors.confirmPassword?.message}
          />
          
          {errors.root && <p className="text-red-600 text-sm">{errors.root.message}</p>}
          
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? 'Creating account...' : 'Create account'}
          </Button>
          
          <div className="text-center">
            <Button variant="outline" to="/login">
              Already have an account?
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
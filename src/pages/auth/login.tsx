import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { Input, PasswordInput } from '../../components/inputs';
import { Button } from '../../components/buttons';
import { authService } from '../../services/auth';
import { useAuthStore } from '../../store/auth';
import { loginSchema, type LoginFormData } from '../../schemas/auth';

export default function Login() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const user = await authService.login(data);
      login(user);
      navigate('/dashboard');
    } catch (err) {
      setError('root', { message: 'Invalid credentials' });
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
          <p className="mt-2 text-gray-600">Sign in to your account</p>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            label="Username"
            icon="user"
            {...register('username')}
            error={errors.username?.message}
          />
          
          <PasswordInput
            label="Password"
            {...register('password')}
            error={errors.password?.message}
          />
          
          {errors.root && <p className="text-red-600 text-sm">{errors.root.message}</p>}
          
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </Button>
          
          <div className="text-center">
            <Button variant="outline" to="/register">
              Create account
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
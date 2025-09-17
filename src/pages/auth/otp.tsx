import { useState } from 'react';
import { OTPInput } from '../../components/inputs';
import { Button } from '../../components/buttons';

export default function OTP() {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) {
      setError('Please enter all 6 digits');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      // Simulate OTP verification
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('OTP verified successfully!');
    } catch (err) {
      setError('Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">project.setup</h1>
          <p className="mt-2 text-gray-600">Enter verification code</p>
          <p className="text-sm text-gray-500">We sent a 6-digit code to your phone</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <OTPInput
            label="Verification Code"
            value={otp}
            onChange={setOtp}
            error={error}
          />
          
          <Button
            type="submit"
            disabled={loading || otp.length !== 6}
            className="w-full"
          >
            {loading ? 'Verifying...' : 'Verify Code'}
          </Button>
          
          <div className="text-center">
            <Button variant="outline" to="/login">
              Back to Login
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
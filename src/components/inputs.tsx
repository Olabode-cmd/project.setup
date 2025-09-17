import { forwardRef, type InputHTMLAttributes, useState, useRef } from 'react';
import { Eye, EyeOff, Upload, Image, Phone, Mail, User, Lock } from 'lucide-react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: 'user' | 'mail' | 'phone';
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className = '', ...props }, ref) => {
    const IconComponent = icon === 'user' ? User : icon === 'mail' ? Mail : icon === 'phone' ? Phone : null;
    
    return (
      <div className="space-y-1">
        {label && (
          <label className="block text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        <div className="relative">
          {IconComponent && (
            <IconComponent className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          )}
          <input
            ref={ref}
            className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors ${
              error ? 'border-red-500' : ''
            } ${IconComponent ? 'pl-10' : ''} ${className}`}
            {...props}
          />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';

interface PasswordInputProps extends Omit<InputProps, 'type'> {}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className = '', ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    
    return (
      <div className="space-y-1">
        {props.label && (
          <label className="block text-sm font-medium text-gray-700">
            {props.label}
          </label>
        )}
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            ref={ref}
            type={showPassword ? 'text' : 'password'}
            className={`w-full px-3 py-2 pl-10 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors ${
              props.error ? 'border-red-500' : ''
            } ${className}`}
            {...props}
          />
          <button
            type="button"
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
        {props.error && <p className="text-sm text-red-600">{props.error}</p>}
      </div>
    );
  }
);

PasswordInput.displayName = 'PasswordInput';

interface FileInputProps extends Omit<InputProps, 'type'> {
  accept?: string;
  multiple?: boolean;
}

export const FileInput = forwardRef<HTMLInputElement, FileInputProps>(
  ({ label, error, className = '', ...props }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    
    return (
      <div className="space-y-1">
        {label && (
          <label className="block text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        <div
          className={`w-full px-3 py-2 border-2 border-dashed border-gray-300 rounded-md hover:border-gray-400 cursor-pointer ${
            error ? 'border-red-500' : ''
          } ${className}`}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="flex items-center justify-center space-x-2 text-gray-500">
            <Upload className="w-4 h-4" />
            <span className="text-sm">Click to upload</span>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            {...props}
          />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);

FileInput.displayName = 'FileInput';

interface ImageInputProps extends Omit<InputProps, 'type'> {
  preview?: string;
}

export const ImageInput = forwardRef<HTMLInputElement, ImageInputProps>(
  ({ label, error, preview, className = '', ...props }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    
    return (
      <div className="space-y-1">
        {label && (
          <label className="block text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        <div
          className={`w-full h-32 border-2 border-dashed border-gray-300 rounded-md hover:border-gray-400 cursor-pointer flex items-center justify-center ${
            error ? 'border-red-500' : ''
          } ${className}`}
          onClick={() => fileInputRef.current?.click()}
        >
          {preview ? (
            <img src={preview} alt="Preview" className="h-full w-full object-cover rounded-md" />
          ) : (
            <div className="flex flex-col items-center space-y-2 text-gray-500">
              <Image className="w-8 h-8" />
              <span className="text-sm">Click to upload image</span>
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            {...props}
          />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);

ImageInput.displayName = 'ImageInput';

interface OTPInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  label?: string;
}

export const OTPInput = ({ length = 6, value, onChange, error, label }: OTPInputProps) => {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  
  const handleChange = (index: number, digit: string) => {
    if (!/^\d*$/.test(digit)) return;
    
    const newValue = value.split('');
    newValue[index] = digit;
    onChange(newValue.join(''));
    
    if (digit && index < length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };
  
  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !value[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };
  
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <div className="flex space-x-2 justify-center">
        {Array.from({ length }, (_, index) => (
          <input
            key={index}
            ref={(el) => { inputs.current[index] = el; }}
            type="text"
            maxLength={1}
            value={value[index] || ''}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className={`w-12 h-12 text-center border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors ${
              error ? 'border-red-500' : ''
            }`}
          />
        ))}
      </div>
      {error && <p className="text-sm text-red-600 text-center">{error}</p>}
    </div>
  );
};
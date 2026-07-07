import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Eye, EyeOff, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

const userTypes = [
  { value: 'org_admin', label: 'Org Admin' },
  { value: 'project_manager', label: 'Project Manager' },
  { value: 'site_engineer', label: 'Site Engineer' },
  { value: 'contractor', label: 'Contractor' },
  { value: 'site_worker', label: 'Site Worker' },
  { value: 'client', label: 'Client' },
];

const userIdPrefixes = [
  { value: 'AC', label: 'AC - Accountant' },
  { value: 'SE', label: 'SE - Site Engineer' },
  { value: 'PM', label: 'PM - Project Manager' },
  { value: 'SW', label: 'SW - Site Worker' },
  { value: 'CT', label: 'CT - Contractor' },
];

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [userType, setUserType] = useState('');
  const [forgotDialogOpen, setForgotDialogOpen] = useState(false);

  const isClient = userType === 'client';

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Image Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1541976590-713941681591?w=1920&h=1080&fit=crop"
          alt="Construction"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#191979]/90 via-[#191979]/80 to-[#191979]/60" />

        {/* Content Overlay */}
        <div className="absolute inset-0 flex flex-col justify-center px-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
              <Building2 className="w-7 h-7 text-[#191979]" />
            </div>
            <span className="text-2xl font-bold text-white">BuildTrack</span>
          </div>

          <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
            Welcome Back<br />
            <span className="text-[#C9A227]">Manage with Confidence</span>
          </h2>

          <p className="text-white/80 text-lg max-w-md mb-8">
            Access your dashboard to track projects, manage workforce, and monitor progress in real-time.
          </p>

          {/* Features */}
          <div className="space-y-4">
            {[
              'Real-time project monitoring',
              'Comprehensive workforce management',
              'Budget tracking & analytics',
              'Seamless team collaboration'
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#C9A227] flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-white/90">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-[#F7F8FA]">
        <div className="w-full max-w-lg">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
            <div className="w-10 h-10 bg-[#191979] rounded-xl flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[#191979]">BuildTrack</span>
          </div>

          <div className="text-center lg:text-left mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-[#1A1A2E] mb-2">
              Login to Your Account
            </h1>
            <p className="text-[#5C5F6D]">
              Enter your credentials to access the dashboard
            </p>
          </div>

          <form className="space-y-5">
            {/* User Type */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                User Type <span className="text-red-500">*</span>
              </label>
              <Select value={userType} onValueChange={setUserType}>
                <SelectTrigger className="h-12 rounded-xl border-[#E5E7EB] bg-white">
                  <SelectValue placeholder="Select user type" />
                </SelectTrigger>
                <SelectContent>
                  {userTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* User ID */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                User ID <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2">
                {/* Prefix Dropdown */}
                <div className={cn('w-28', isClient && 'opacity-50 pointer-events-none')}>
                  <Select disabled={isClient}>
                    <SelectTrigger className="h-12 rounded-xl border-[#E5E7EB] bg-white">
                      <SelectValue placeholder="Prefix" />
                    </SelectTrigger>
                    <SelectContent>
                      {userIdPrefixes.map((prefix) => (
                        <SelectItem key={prefix.value} value={prefix.value}>
                          {prefix.value}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Separator */}
                {!isClient && (
                  <div className="flex items-center text-[#5C5F6D] font-medium">
                    -
                  </div>
                )}

                {/* ID Input */}
                <input
                  type="text"
                  placeholder={isClient ? "Enter your registered email" : "Enter your ID"}
                  className="input-premium flex-1"
                />
              </div>
              {isClient && (
                <p className="text-xs text-[#5C5F6D] mt-1.5">
                  Clients log in using their registered email address
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  className="input-premium pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#5C5F6D] hover:text-[#191979]"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <Link to="/dashboard">
              <Button
                type="submit"
                className="w-full h-12 bg-[#191979] hover:bg-[#141461] text-white rounded-xl font-medium"
              >
                Login
              </Button>
            </Link>

            {/* Forgot Password */}
            <Dialog open={forgotDialogOpen} onOpenChange={setForgotDialogOpen}>
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="w-full text-center text-sm text-[#191979] hover:underline font-medium flex items-center justify-center gap-1.5"
                >
                  <HelpCircle className="w-4 h-4" />
                  Forgot Password / User ID?
                </button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Recover Your Account</DialogTitle>
                  <DialogDescription>
                    Enter your registered email to receive a recovery OTP
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div>
                    <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                      Registered Email
                    </label>
                    <input
                      type="email"
                      placeholder="Enter your registered email"
                      className="input-premium"
                    />
                  </div>
                  <Button
                    className="w-full h-11 bg-[#191979] hover:bg-[#141461] text-white rounded-xl"
                    onClick={() => setForgotDialogOpen(false)}
                  >
                    Send Recovery OTP
                  </Button>
                  <p className="text-center text-sm text-[#5C5F6D]">
                    An OTP will be sent to your email for verification
                  </p>
                </div>
              </DialogContent>
            </Dialog>

            {/* Switch to Register */}
            <p className="text-center text-sm text-[#5C5F6D]">
              Don't have an account?{' '}
              <Link to="/register" className="text-[#191979] hover:underline font-medium">
                Register here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

// Helper function
function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}

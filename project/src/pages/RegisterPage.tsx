import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const organizationTypes = [
  'Construction Company',
  'Contractor',
  'Real Estate Developer',
  'Infrastructure Company',
  'Government Organization',
  'Engineering Consultancy',
  'Architecture Firm',
  'Individual',
  'Other'
];

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Image Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=1080&fit=crop"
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
            Build Your Vision<br />
            <span className="text-[#C9A227]">Track Every Milestone</span>
          </h2>

          <p className="text-white/80 text-lg max-w-md mb-8">
            Join the leading construction management platform trusted by hundreds of organizations across India.
          </p>

          {/* Stats */}
          <div className="flex gap-12">
            <div>
              <p className="text-3xl font-bold text-white">500+</p>
              <p className="text-white/60">Organizations</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">10K+</p>
              <p className="text-white/60">Projects</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">₹500Cr+</p>
              <p className="text-white/60">Managed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-[#F7F8FA] overflow-y-auto">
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
              Register Your Organization
            </h1>
            <p className="text-[#5C5F6D]">
              Create your organization account to get started
            </p>
          </div>

          <form className="space-y-5">
            {/* Organization Name */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                Organization Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter organization name"
                className="input-premium"
              />
            </div>

            {/* Organization Type */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                Organization Type <span className="text-red-500">*</span>
              </label>
              <Select>
                <SelectTrigger className="h-12 rounded-xl border-[#E5E7EB] bg-white">
                  <SelectValue placeholder="Select organization type" />
                </SelectTrigger>
                <SelectContent>
                  {organizationTypes.map((type) => (
                    <SelectItem key={type} value={type.toLowerCase().replace(/\s+/g, '_')}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Business Email */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                Business Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="Enter business email"
                className="input-premium"
              />
            </div>

            {/* Admin Full Name */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                Admin Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="input-premium"
              />
            </div>

            {/* Admin Email */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                Admin Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="Enter admin email"
                className="input-premium"
              />
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                Mobile Number <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-3">
                <div className="w-24">
                  <Select defaultValue="+91">
                    <SelectTrigger className="h-12 rounded-xl border-[#E5E7EB] bg-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="+91">+91</SelectItem>
                      <SelectItem value="+1">+1</SelectItem>
                      <SelectItem value="+44">+44</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <input
                  type="tel"
                  placeholder="Enter mobile number"
                  className="input-premium flex-1"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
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
              {/* Password Requirements */}
              <div className="mt-2 grid grid-cols-2 gap-2">
                {['Min 8 characters', '1 uppercase letter', '1 number', '1 special character'].map((req) => (
                  <div key={req} className="flex items-center gap-1.5 text-xs text-[#5C5F6D]">
                    <div className="w-3 h-3 rounded-full border border-[#E5E7EB]" />
                    {req}
                  </div>
                ))}
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                Confirm Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm your password"
                  className="input-premium pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#5C5F6D] hover:text-[#191979]"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-start gap-3">
              <Checkbox
                id="terms"
                checked={agreedToTerms}
                onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                className="mt-1"
              />
              <label htmlFor="terms" className="text-sm text-[#5C5F6D] leading-relaxed">
                I agree to the{' '}
                <a href="#" className="text-[#191979] hover:underline font-medium">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="text-[#191979] hover:underline font-medium">Privacy Policy</a>
              </label>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-12 bg-[#191979] hover:bg-[#141461] text-white rounded-xl font-medium"
              disabled={!agreedToTerms}
            >
              Register Organization
            </Button>

            {/* Note */}
            <p className="text-center text-sm text-[#5C5F6D]">
              An activation link will be sent to your registered email
            </p>

            {/* Switch to Login */}
            <p className="text-center text-sm text-[#5C5F6D]">
              Already have an account?{' '}
              <Link to="/login" className="text-[#191979] hover:underline font-medium">
                Login here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

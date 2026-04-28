import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { ShieldCheck, Upload, CreditCard, FileText, CheckCircle, Loader2, AlertCircle, Smartphone, ArrowRight } from 'lucide-react';
import { verifyUser } from '../services/authService';

interface VerificationProps {
  user: User;
  onVerified: (user: User) => void;
}

const Verification: React.FC<VerificationProps> = ({ user, onVerified }) => {
  const [step, setStep] = useState(1); // 1: Input, 2: Review, 3: OTP
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [aadhaar, setAadhaar] = useState('');
  const [pan, setPan] = useState('');
  
  // File simulation states
  const [aadhaarFile, setAadhaarFile] = useState<string | null>(null);
  const [panFile, setPanFile] = useState<string | null>(null);
  
  // OTP State
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    let interval: any;
    if (step === 3 && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  const handleAadhaarUpload = () => {
    // Simulate upload
    setAadhaarFile("aadhaar_card.pdf");
  };

  const handlePanUpload = () => {
    // Simulate upload
    setPanFile("pan_card.jpg");
  };

  const handleSendOtp = () => {
    setIsSubmitting(true);
    // Simulate sending OTP delay
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(3);
      setTimer(30);
    }, 1500);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return; // Only allow single digit
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.join('').length !== 6) return;

    setIsSubmitting(true);
    try {
      const updatedUser = await verifyUser();
      onVerified(updatedUser);
    } catch (error) {
      console.error("Verification failed", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepIndicator = () => (
    <div className="flex border-b border-slate-100">
      <div className={`flex-1 p-4 text-center border-b-2 ${step === 1 ? 'border-brand-600 text-brand-600 font-semibold' : 'border-transparent text-slate-400'}`}>
        1. Details
      </div>
      <div className={`flex-1 p-4 text-center border-b-2 ${step === 2 ? 'border-brand-600 text-brand-600 font-semibold' : 'border-transparent text-slate-400'}`}>
        2. Review
      </div>
      <div className={`flex-1 p-4 text-center border-b-2 ${step === 3 ? 'border-brand-600 text-brand-600 font-semibold' : 'border-transparent text-slate-400'}`}>
        3. Verify OTP
      </div>
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
        
        {/* Header */}
        <div className="bg-brand-600 p-6 text-white text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
            <ShieldCheck size={32} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold">KYC Verification</h2>
          <p className="text-brand-100 mt-2 text-sm">Verify your identity to start investing securely.</p>
        </div>

        {renderStepIndicator()}

        <div className="p-8">
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex gap-3 items-start">
                 <AlertCircle className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
                 <p className="text-sm text-blue-800">Please ensure the details match your official documents. This process is mandatory for regulatory compliance.</p>
              </div>

              {/* Aadhaar Section */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Aadhaar Number</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FileText className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    value={aadhaar}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, '');
                      if (val.length <= 12) setAadhaar(val);
                    }}
                    placeholder="1234 5678 9012"
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg focus:ring-brand-500 focus:border-brand-500"
                  />
                  {aadhaar.length === 12 && (
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>
                  )}
                </div>
                <div className="mt-2">
                  {!aadhaarFile ? (
                    <button type="button" onClick={handleAadhaarUpload} className="flex items-center text-sm text-brand-600 hover:text-brand-700 font-medium">
                      <Upload size={16} className="mr-1" /> Upload Aadhaar Front (Max 5MB)
                    </button>
                  ) : (
                    <div className="flex items-center text-sm text-green-600 bg-green-50 px-3 py-1.5 rounded-md w-fit">
                      <CheckCircle size={14} className="mr-1" /> {aadhaarFile}
                      <button type="button" onClick={() => setAadhaarFile(null)} className="ml-2 text-slate-400 hover:text-red-500">×</button>
                    </div>
                  )}
                </div>
              </div>

              {/* PAN Section */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">PAN Card Number</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <CreditCard className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    value={pan}
                    onChange={(e) => {
                       const val = e.target.value.toUpperCase();
                       if (val.length <= 10) setPan(val);
                    }}
                    placeholder="ABCDE1234F"
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg focus:ring-brand-500 focus:border-brand-500 uppercase"
                  />
                  {pan.length === 10 && (
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>
                  )}
                </div>
                <div className="mt-2">
                  {!panFile ? (
                    <button type="button" onClick={handlePanUpload} className="flex items-center text-sm text-brand-600 hover:text-brand-700 font-medium">
                      <Upload size={16} className="mr-1" /> Upload PAN Card (Max 5MB)
                    </button>
                  ) : (
                    <div className="flex items-center text-sm text-green-600 bg-green-50 px-3 py-1.5 rounded-md w-fit">
                      <CheckCircle size={14} className="mr-1" /> {panFile}
                      <button type="button" onClick={() => setPanFile(null)} className="ml-2 text-slate-400 hover:text-red-500">×</button>
                    </div>
                  )}
                </div>
              </div>

              <button 
                type="button" 
                onClick={() => setStep(2)}
                disabled={aadhaar.length !== 12 || pan.length !== 10 || !aadhaarFile || !panFile}
                className="w-full bg-brand-600 text-white py-3 rounded-xl font-semibold hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all mt-4 flex items-center justify-center"
              >
                Review Details <ArrowRight size={18} className="ml-2" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-fade-in text-center">
               <div className="py-4">
                 <h3 className="text-lg font-semibold text-slate-900 mb-4">Confirm Details</h3>
                 
                 <div className="bg-slate-50 rounded-xl p-4 text-left space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                       <span className="text-slate-500 text-sm">Aadhaar Number</span>
                       <span className="font-mono font-medium text-slate-900">{aadhaar.replace(/(\d{4})/g, '$1 ').trim()}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                       <span className="text-slate-500 text-sm">PAN Number</span>
                       <span className="font-mono font-medium text-slate-900">{pan}</span>
                    </div>
                    <div className="flex justify-between items-center">
                       <span className="text-slate-500 text-sm">Documents</span>
                       <span className="text-green-600 text-sm font-medium flex items-center gap-1">
                         <CheckCircle size={14} /> Uploaded
                       </span>
                    </div>
                 </div>
               </div>

               <div className="flex gap-4">
                  <button 
                    type="button" 
                    onClick={() => setStep(1)}
                    className="flex-1 bg-white border border-slate-300 text-slate-700 py-3 rounded-xl font-semibold hover:bg-slate-50 transition-all"
                  >
                    Edit
                  </button>
                  <button 
                    type="button" 
                    onClick={handleSendOtp}
                    disabled={isSubmitting}
                    className="flex-1 bg-brand-600 text-white py-3 rounded-xl font-semibold hover:bg-brand-700 disabled:opacity-70 transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="animate-spin" size={20} /> Sending OTP...
                      </>
                    ) : (
                      <>
                        <Smartphone size={18} /> Get OTP
                      </>
                    )}
                  </button>
               </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8 animate-fade-in text-center">
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Enter OTP</h3>
                <p className="text-slate-500 text-sm">
                  We've sent a verification code to the mobile number linked with Aadhaar ending in <span className="font-semibold text-slate-900">XXXX {aadhaar.slice(-4)}</span>
                </p>
              </div>

              <div className="flex gap-2 justify-center">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-${idx}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Backspace' && !digit && idx > 0) {
                        const prev = document.getElementById(`otp-${idx - 1}`);
                        prev?.focus();
                      }
                    }}
                    className="w-12 h-12 text-center text-xl font-bold border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                  />
                ))}
              </div>

              <div className="text-sm">
                {timer > 0 ? (
                  <span className="text-slate-500">Resend code in {timer}s</span>
                ) : (
                  <button 
                    onClick={() => { setTimer(30); /* Resend logic */ }}
                    className="text-brand-600 font-semibold hover:underline"
                  >
                    Resend Code
                  </button>
                )}
              </div>

              <button 
                onClick={handleVerify}
                disabled={otp.some(d => !d) || isSubmitting}
                className="w-full bg-brand-600 text-white py-3 rounded-xl font-semibold hover:bg-brand-700 disabled:opacity-70 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" size={20} /> Verifying...
                  </>
                ) : (
                  "Verify & Complete KYC"
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Verification;
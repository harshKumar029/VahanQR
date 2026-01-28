import { motion } from 'framer-motion';
import { Phone, ArrowRight } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import type { KeyboardEvent, ChangeEvent } from 'react';
import LoginImage from '../../public/images/login&signup/index.png';
import { Link } from 'react-router-dom';

const SignupPage = () => {
  const [step, setStep] = useState<number>(1);
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [timer, setTimer] = useState<number>(60);
  const [canResend, setCanResend] = useState<boolean>(false);

  // REF TYPE FIX ✔
  const otpRefs = useRef<HTMLInputElement[]>([]);

  // Timer
  useEffect(() => {
    if (step === 2 && timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);

      return () => clearInterval(interval);
    } else if (timer === 0) {
      setCanResend(true);
    }
  }, [step, timer]);

  const handlePhoneSubmit = () => {
    if (phoneNumber.length >= 10) {
      console.log('Sending OTP to:', phoneNumber);
      setStep(2);
      setTimer(60);
      setCanResend(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value[0];
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  // TYPE FIX ✔
  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpSubmit = () => {
    const otpCode = otp.join('');
    if (otpCode.length === 6) {
      console.log('Verifying OTP:', otpCode, 'for phone:', phoneNumber);
    }
  };

  const handleResendOtp = () => {
    if (canResend) {
      console.log('Resending OTP to:', phoneNumber);
      setTimer(60);
      setCanResend(false);
      setOtp(['', '', '', '', '', '']);
    }
  };

  return (
    <section className="flex items-center w-full h-screen bg-white">
      <div className="flex flex-row items-center w-full h-fit  ">
        {/* Left Section */}
        <div className="flex-1 flex flex-col   justify-center items-center px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md"
          >
            {/* Logo */}
            <div className="w-full  mb-5">
              <Link to={'/'} className="inline-block border-0 bg-transparent cursor-pointer p-0">
                <img
                  src="VahanOR-logo.svg"
                  alt="VahanQR Logo"
                  className="h-8 transition-opacity duration-300 hover:opacity-80"
                />
              </Link>
            </div>

            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
                {step === 1 ? (
                  <>
                    Create Your
                    <br />
                    Account
                  </>
                ) : (
                  <>
                    Verify Your
                    <br />
                    Phone Number
                  </>
                )}
              </h1>
              <p className="text-sm text-gray-600 mt-3">
                {step === 1
                  ? 'Enter your phone number to get started'
                  : `We've sent a code to ${phoneNumber}`}
              </p>
            </div>

            {/* Step 1 */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Phone Number
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                      <Phone size={20} />
                    </div>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={phoneNumber}
                      onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        setPhoneNumber(e.target.value.replace(/\D/g, ''))
                      }
                      maxLength={10}
                      className="w-full pl-12 pr-4 py-2.5 rounded-lg outline-none border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all duration-200"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1.5">We'll send you a verification code</p>
                </div>

                <motion.button
                  onClick={handlePhoneSubmit}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={phoneNumber.length < 10}
                  className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold shadow-sm hover:bg-blue-700 transition-colors duration-200 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  Continue <ArrowRight size={20} />
                </motion.button>
                <div className="text-center">
                  <p className="text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link
                      to="/login"
                      className="text-blue-600 hover:text-blue-700 font-semibold transition-colors border-0 bg-transparent cursor-pointer"
                    >
                      Login
                    </Link>
                  </p>
                </div>
              </motion.div>
            )}

            {/* Step 2: OTP */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Enter Verification Code
                  </label>
                  <div className="flex gap-2 justify-between">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        ref={(el) => {
                          if (el) otpRefs.current[index] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        className="w-12 h-12 sm:w-14 sm:h-14 text-center text-xl font-semibold rounded-lg outline-none border-2 border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all duration-200"
                      />
                    ))}
                  </div>
                </div>

                <div className="text-center">
                  {!canResend ? (
                    <p className="text-sm text-gray-600">
                      Resend code in <span className="font-semibold text-blue-600">{timer}s</span>
                    </p>
                  ) : (
                    <button
                      onClick={handleResendOtp}
                      className="text-sm text-blue-600 hover:text-blue-700 font-semibold"
                    >
                      Resend Code
                    </button>
                  )}
                </div>

                <motion.button
                  onClick={handleOtpSubmit}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={otp.join('').length !== 6}
                  className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold shadow-sm hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  Verify & Create Account
                </motion.button>

                <div className="text-center">
                  <button
                    onClick={() => setStep(1)}
                    className="text-sm text-gray-600 hover:text-gray-800"
                  >
                    Change phone number
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>

        <div className="hidden lg:flex  flex-1 p-2 items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="w-full h-full max-w-2xl  relative"
          >
            <div className="absolute top-0 left-0 bg-blue-700/10 rounded-2xl h-full w-full"></div>
            <img
              alt="signup illustration"
              className="w-full h-full object-cover  rounded-2xl shadow-2xl"
              src={LoginImage}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SignupPage;

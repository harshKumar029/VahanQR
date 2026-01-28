import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { useEffect, useState } from 'react';
import HeroImage1 from '/images/hero/car.png';
import HeroImage2 from '/images/hero/auto.png';
import HeroImage3 from '/images/hero/bike.png';
import { Link, useNavigate } from 'react-router-dom';
const LoginPage = () => {
  const images = [HeroImage1, HeroImage2, HeroImage3];
  const [showPassword, setShowPassword] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 2000); // Change image every 2 second

    return () => clearInterval(interval);
  }, [images.length]);

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    console.log('Login attempt:', { email, password });
  };

  const handleForgotPassword = () => {
    navigate('/forgot-password');
  };

  return (
    <div className="flex flex-row max-h-screen sm:mt-10  overflow-y-auto bg-white">
      {/* Left Section - Form */}
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Logo */}
          <div className="w-full mb-5">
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
              Hello,
              <br />
              Welcome Back
            </h1>
            <p className="text-sm text-gray-600 mt-3">Hey, welcome back to your special place</p>
          </div>

          {/* Form */}
          <div className="space-y-4">
            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg outline-none border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all duration-200"
                required
              />
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 pr-12 rounded-lg outline-none border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all duration-200"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors border-0 bg-transparent cursor-pointer"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <button
                onClick={handleForgotPassword}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors border-0 bg-transparent cursor-pointer"
              >
                Forgot Password?
              </button>
            </div>

            {/* Login Button */}
            <motion.button
              onClick={handleSubmit}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold shadow-sm hover:bg-blue-700 transition-colors duration-200 border-0 cursor-pointer"
            >
              Login
            </motion.button>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">or</span>
              </div>
            </div>

            {/* Sign Up Link */}
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <Link
                  to={'/signup'}
                  className="text-blue-600 hover:text-blue-700 font-semibold transition-colors border-0 bg-transparent cursor-pointer"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Section - Image */}
      <div className="hidden lg:flex flex-1 p-2 items-center justify-center ">
        {/* <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full h-full max-w-2xl"
        >
          <img
            alt="login illustration"
            className="w-full h-full object-cover rounded-2xl shadow-2xl"
            src={LoginImage}
          />
        </motion.div> */}
        <div className="w-full lg:flex-1 flex justify-center items-center pt-4 lg:pt-10 mb-8 lg:mb-0 lg:order-last">
          <div className="relative overflow-hidden w-full h-[350px] lg:h-[400px]">
            {images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Hero Image ${index + 1}`}
                className={`absolute top-0 left-0 w-full h-full object-contain transition-opacity duration-1000 ease-in-out ${
                  index === currentImage ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

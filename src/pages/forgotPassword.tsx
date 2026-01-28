import { useState, type ChangeEvent } from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import forgotPasswordImage from '../../public/images/login&signup/index.png';
export default function PasswordReset() {
  const [email, setEmail] = useState<string>('');

  const handleSubmit = (): void => {
    console.log('Reset password for:', email);
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setEmail(e.target.value);
  };

  // Animation Variants (Fixed for TypeScript)
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1], // easeOut
      },
    },
  };

  const imageVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1], // easeOut
      },
    },
  };

  const buttonVariants: Variants = {
    hover: {
      scale: 1.02,
      transition: {
        duration: 0.2,
        ease: [0.4, 0, 0.2, 1], // easeInOut
      },
    },
    tap: {
      scale: 0.98,
    },
  };

  return (
    <div className="h-screen bg-white flex">
      {/* Left Panel */}
      <motion.div
        className="hidden lg:flex lg:w-1/2 bg-blue-50  flex-col justify-between"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Floating Image */}
        <motion.div
          className="flex h-full justify-center py-2 px-5 items-center flex-1"
          variants={imageVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.img
            src={forgotPasswordImage}
            alt="Forgot Password"
            className="h-full rounded-lg"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      </motion.div>

      {/* Right Panel */}
      <div className="flex justify-center flex-1 ">
        <div className=" sm:min-w-md flex  items-start flex-col justify-center p-8">
          {/* Logo */}
          <motion.div
            className=" mb-5 pl-2 "
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link to="/" className="inline-block cursor-pointer">
              <motion.img
                src="VahanOR-logo.svg"
                alt="VahanQR Logo"
                className="h-8"
                whileHover={{ opacity: 0.8 }}
                transition={{ duration: 0.3 }}
              />
            </Link>
          </motion.div>
          <motion.div
            className="w-full max-w-md  space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Text */}
            <motion.div className=" space-y-2" variants={itemVariants}>
              <h2 className="sm:text-3xl text-2xl px-2 font-bold text-gray-900">
                Forgot Password?
              </h2>
              <p className="text-gray-500 text-sm">
                No worries, we’ll send you reset instructions.
              </p>
            </motion.div>

            {/* Form */}
            <motion.div className="space-y-6" variants={itemVariants}>
              {/* Email Input */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>

                <motion.input
                  id="email"
                  type="email"
                  placeholder="john@doe.com"
                  value={email}
                  onChange={handleEmailChange}
                  className=" w-full px-4 py-3 border border-gray-300 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-blue-700"
                  whileFocus={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                />
              </motion.div>

              {/* Reset Button */}
              <motion.button
                onClick={handleSubmit}
                className=" w-full bg-blue-700 hover:bg-blue-800 text-white font-medium 
                         py-3 px-4 rounded-lg transition-colors duration-200"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Reset Password
              </motion.button>

              {/* Back Button */}
              <Link to={'/login'}>
                <motion.button
                  onClick={() => console.log('Back to login')}
                  className="w-full flex items-center justify-center gap-2 text-gray-600 
              hover:text-gray-800 font-medium py-2 transition-colors duration-200"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  <motion.div
                    animate={{ x: [0, -3, 0] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <ArrowLeft size={18} />
                  </motion.div>
                  Back to log in
                </motion.button>
              </Link>
            </motion.div>

            {/* Footer */}
            <motion.div className="text-center text-sm text-gray-600" variants={itemVariants}>
              Don’t have an account?{' '}
              <Link to={'/signup'}>
                <motion.a
                  href="#"
                  className="text-blue-700 hover:text-blue-800 font-medium"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  Sign Up
                </motion.a>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

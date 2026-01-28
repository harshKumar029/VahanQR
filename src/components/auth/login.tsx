const LoginPage = () => {
  return (
    <div className="flex flex-col lg:flex-row h-screen bg-black">
      {/* --- Left Side: Illustration --- */}
      <div className="hidden lg:flex w-full lg:w-[70%] relative">
        {/* You can replace this with your own illustration */}
        <img
          src="/images/login_img.png"
          alt="Login Illustration"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>

        {/* Content: Logo and Text */}
        <div className="absolute inset-0 flex flex-col justify-end p-8 lg:py-12 lg:px-32 text-white">
          {/* Text */}
          <div className="text-left">
            <div className="w-16 h-1 bg-blue-500 mb-4 rounded"></div>
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
              Connect With Your Vehicle
            </h2>
            <p className="mt-4 text-lg text-gray-300 max-w-md">
              Simple, secure, and smart access to all your vehicle information and services.
            </p>
          </div>
        </div>
      </div>

      {/* --- Right Side: Login Form --- */}
      <div className="w-full lg:w-[30%] mt-30 lg:mt-0 flex items-center justify-center p-10 bg-black relative">
        {/* Glow Background */}
        <div className="absolute top-1/2 -translate-y-1/2 right-0 w-[380px] h-[380px] bg-blue-600/20 blur-[110px] rounded-full pointer-events-none"></div>

        <div className="w-full max-w-sm relative z-10">
          {/* Headline */}
          <h1 className="text-white text-3xl font-semibold mb-3 text-center">Welcome Back</h1>
          <p className="text-gray-400 text-center mb-10 text-sm">
            Access your vehicle information securely.
          </p>

          {/* Form */}
          <form className="space-y-7">
            {/* Mobile Input */}
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Mobile Number</label>

              <div className="flex items-center backdrop-blur-xl bg-white/5 border border-gray-700 rounded-xl px-4 py-3 focus-within:border-blue-500 transition-all">
                <span className="text-gray-300 text-sm mr-3 flex items-center gap-1">🇮🇳 +91</span>

                <input
                  type="tel"
                  placeholder="Enter mobile number"
                  className="flex-1 bg-transparent text-gray-200 placeholder-gray-500 outline-none"
                />
              </div>
            </div>

            {/* Continue Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold text-lg hover:opacity-90 transition-all shadow-xl shadow-blue-800/30"
            >
              Continue
            </button>
          </form>

          {/* Footer Text */}
          <p className="text-gray-600 text-xs text-center mt-8">
            By continuing, you agree to our{' '}
            <span className="text-blue-500 underline cursor-pointer">Privacy Policy</span>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

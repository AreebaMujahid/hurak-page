const SignUp = () => {
  return (
    <div className="min-h-screen flex bg-[#F5F5F5]">
      {/* LEFT SIDE */}
      <div className="hidden md:flex w-1/2 items-center justify-center">
        <div className="w-[763px] h-[865px]">
          <img
            src="/assets/image.png"
            alt="Design Image"
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/2 bg-grey flex items-center justify-center">
        <div className="w-full max-w-md px-8">
          {/* Heading */}
          <h2 className="text-2xl font-extrabold mb-1">Welcome back, Yash</h2>
          <p className="text-gray-500 mb-6">Please enter your details</p>

          {/* Form */}
          <form className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-indigo-600" />
                Terms & Conditions
              </label>

              <a href="#" className="text-indigo-600 hover:underline">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white py-2 rounded-md hover:opacity-90 transition"
            >
              Log in
            </button>
          </form>

          <p className="text-sm text-center mt-6">
            Don’t have an account?
            <span className="text-indigo-600 font-medium cursor-pointer hover:underline">
              {" "}
              Sign up for free
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;

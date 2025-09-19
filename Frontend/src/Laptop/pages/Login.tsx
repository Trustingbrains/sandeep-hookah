import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; 

export default function Login() {
  const [formData, setFormData] = useState({
    phone: "",
    otp: "",
  });

  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth(); 

  // Input handle
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // OTP Generate (demo)
  const handleSendOtp = () => {
    if (!formData.phone || formData.phone.length < 10) {
      alert("Please enter a valid phone number");
      return;
    }

    // Demo ke liye random 4 digit OTP generate karenge
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(otp);
    setOtpSent(true);

    // Normally: OTP SMS API se jayega
    alert(`Your OTP is: ${otp} (Demo)`);
  };

  // Verify OTP
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.otp === generatedOtp) {
      // ✅ Demo user & token
      const token = "tok_" + Math.random().toString(36).substring(2, 15); // random token
      const user = {
        id: Date.now().toString(),
        phone: formData.phone,
      };

      // ✅ OTP correct
      login(user, token); 

      alert("Login successful!");
      navigate("/"); // Redirect to homepage
    } else {
      alert("Invalid OTP!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-blue-100 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Login with Phone
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Phone Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Phone Number
            </label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              maxLength={10}
              className="mt-1 w-full px-4 py-2 border border-black text-black rounded-xl shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
            />
          </div>

          {/* OTP Section */}
          {otpSent && (
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Enter OTP
              </label>
              <input
                type="text"
                name="otp"
                value={formData.otp}
                onChange={handleChange}
                required
                maxLength={4}
                className="mt-1 w-full px-4 py-2 border border-black text-black rounded-xl shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
              />
            </div>
          )}

          {/* Buttons */}
          {!otpSent ? (
            <button
              type="button"
              onClick={handleSendOtp}
              className="w-full py-2 mt-4 text-white font-semibold bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg transition"
            >
              Send OTP
            </button>
          ) : (
            <button
              type="submit"
              className="w-full py-2 mt-4 text-white font-semibold bg-purple-700 hover:bg-purple-800 rounded-xl shadow-lg transition"
            >
              Verify & Login
            </button>
          )}
        </form>

        {/* Extra Links */}
        <p className="text-sm text-center mt-4 text-gray-600">
          Don’t have an account?{" "}
          <a
            href="/signup"
            className="text-purple-700 font-medium hover:underline"
          >
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}

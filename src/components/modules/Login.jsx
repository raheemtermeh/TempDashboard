import React, { useState } from "react";
import { LogIn, AlertTriangle, Loader, Mail, X } from "lucide-react";
import { useNavigate } from "react-router-dom"; // 👈 استفاده از useNavigate
import NeonButton from "../core/NeonButton";
// import { useNotification } from '../../context/NotificationContext';

// Mock useNotification برای اجرای لوکال
const useNotification = () => ({
  addNotification: (message, type, color) =>
    console.log(`Notification (${type}): ${message}`),
});

// ------------------------------------------------
// کامپوننت جدید: Forget Password Modal (بدون تغییر)
// ------------------------------------------------
const ForgotPasswordModal = ({ isOpen, onClose }) => {
  const [recoveryEmail, setRecoveryEmail] = useState("");
  const { addNotification } = useNotification();

  const handleRecoverySubmit = (e) => {
    e.preventDefault();
    if (!recoveryEmail.includes("@")) {
      addNotification("Please enter a valid email.", "error", "red");
      return;
    }
    addNotification(
      `Recovery link sent to ${recoveryEmail}.`,
      "success",
      "green",
      5000
    );
    setRecoveryEmail("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm p-6 rounded-2xl dark-neumorphic-out bg-gray-800 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-red-400 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <h3 className="text-2xl font-bold text-yellow-400 mb-6 neon-text flex items-center">
          <Mail className="w-6 h-6 mr-2" /> RECOVER PASSWORD
        </h3>

        <form onSubmit={handleRecoverySubmit} className="space-y-5">
          <p className="text-sm text-gray-400">
            Enter your email address to receive a password reset link.
          </p>
          <div className="relative">
            <input
              type="email"
              value={recoveryEmail}
              onChange={(e) => setRecoveryEmail(e.target.value)}
              placeholder="recovery@corp.com"
              className="w-full p-3 rounded-xl dark-neumorphic-in bg-gray-900 text-white neon-input-focus"
              required
            />
          </div>
          <NeonButton type="submit" color="yellow" className="w-full py-3">
            SEND RECOVERY LINK
          </NeonButton>
        </form>
      </div>
    </div>
  );
};

// ------------------------------------------------
// کامپوننت اصلی Login
// ------------------------------------------------

const Login = () => {
  const navigate = useNavigate(); // 👈 فراخوانی هوک هدایت
  const { addNotification } = useNotification();
  const [email, setEmail] = useState("client@secure.ai"); 
  const [password, setPassword] = useState("123456"); 
  const [isLoading, setIsLoading] = useState(false);
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false); 

  // تعریف تابع onLogin برای هدایت
  const onLogin = () => {
    // 💡 هدایت کاربر به صفحه /dashboard
    navigate('/dashboard');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Validation ساده برای جلوگیری از ارسال فیلدهای خالی
    if (!email.includes("@") || password.length < 6) {
      addNotification("Please provide valid credentials.", "error", "red");
      setIsLoading(false);
      return;
    }

    // Mock API Call - شبیه سازی فرآیند
    setTimeout(() => {
      setIsLoading(false);
      
      // 🚨 نکته مهم: ما شرط را حذف کرده و فقط موفقیت آمیز فرض می‌کنیم
      addNotification("Access granted. Redirecting to Dashboard.", "success", "green");
      onLogin(); // 👈 هدایت اجباری
      
    }, 1500);
  };

  return (
    <>
      {/* ریسپانسیو بودن با min-h-screen و p-4 */}
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-gray-100 p-4 sm:p-8">
        <div className="w-full max-w-md p-8 rounded-2xl dark-neumorphic-out bg-gray-800 shadow-2xl transition-all duration-500 hover:shadow-cyan-500/50">
          
          {/* عنوان نئونی بهبود یافته */}
          <h2 className="text-4xl font-extrabold text-center mb-10 tracking-widest neon-text transition-transform duration-500 hover:scale-105">
            <span className="text-cyan-500">SECURE</span> ACCESS
          </h2>

          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {/* فیلد ایمیل */}
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@corp.com"
                className="w-full p-3 rounded-xl dark-neumorphic-in bg-gray-800 text-lg text-white placeholder-gray-500 transition-all duration-300 neon-input-focus"
                required
                disabled={isLoading}
              />
              <label className="absolute -top-3 left-4 text-xs tracking-wider text-cyan-400 bg-gray-800 px-1 rounded-sm">
                EMAIL ADDRESS
              </label>
            </div>

            {/* فیلد رمز عبور */}
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                className="w-full p-3 rounded-xl dark-neumorphic-in bg-gray-800 text-lg text-white placeholder-gray-500 transition-all duration-300 neon-input-focus"
                required
                disabled={isLoading}
              />
              <label className="absolute -top-3 left-4 text-xs tracking-wider text-cyan-400 bg-gray-800 px-1 rounded-sm">
                PASSWORD
              </label>
            </div>

            {/* دکمه ورود نئونی با Loading State */}
            <NeonButton
              type="submit"
              color="cyan"
              className="w-full py-3 mt-8 text-lg flex items-center justify-center"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader className="w-5 h-5 mr-3 animate-spin" />
                  ACCESSING SYSTEM...
                </>
              ) : (
                <>
                  <LogIn className="w-5 h-5 mr-3" />
                  SECURE LOGIN
                </>
              )}
            </NeonButton>
          </form>

          {/* لینک‌های کمکی نئونی */}
          <div className="flex justify-between text-sm mt-6">
            
            {/* Forgot Password */}
            <p
              className="text-gray-500 hover:text-cyan-400 cursor-pointer transition-colors duration-300"
              onClick={() => setIsForgotModalOpen(true)}
            >
              Forgot Password?
            </p>
            
            {/* Help Desk */}
            <p className="text-gray-500 hover:text-yellow-400 cursor-pointer transition-colors duration-300">
              <AlertTriangle className="w-4 h-4 inline mr-1" /> Help Desk
            </p>
          </div>
        </div>
      </div>

      {/* کامپوننت Modal */}
      <ForgotPasswordModal
        isOpen={isForgotModalOpen}
        onClose={() => setIsForgotModalOpen(false)}
      />
    </>
  );
};

export default Login;
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "@/store/slices/authSlice";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Mail,
  Lock,
  LogIn,
  ArrowRight,
  ShieldCheck,
  Loader2,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Login() {
  const [formData, setFormData] = useState({
    emailOrPhone: "",
    password: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!formData.emailOrPhone || !formData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    const resultAction = await dispatch(loginUser(formData));

    if (loginUser.fulfilled.match(resultAction)) {
      const user = resultAction.payload;
      toast.success(`Welcome back, ${user.name || "User"}!`);

      if (user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/");
      }
    } else {
      const payload = resultAction.payload;
      const errorMsg =
        typeof payload === "object" && payload !== null
          ? payload.message || "Login failed. Please verify your credentials."
          : payload || "Login failed. Please try again later.";

      toast.error(errorMsg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#080808] via-[#101010] to-[#171717] px-6 py-16 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        className="
w-full
max-w-[480px]
rounded-[28px]
bg-[#171717]/90
backdrop-blur-xl
border
border-white/10
p-10
shadow-[0_30px_80px_rgba(0,0,0,.55)]
relative
overflow-hidden
"
      >
       <div className="absolute top-0 left-0 w-96 h-96 bg-[#D4AF37]/10 blur-[140px] rounded-full" />
<div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-[#D4AF37]/5 blur-[180px] rounded-full" />

        <header className="relative z-10 text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#D4AF37] mb-5 text-black border border-[#D4AF37]/30">
            <LogIn size={30} />
          </div>

          <p className="text-[#D4AF37] text-[10px] tracking-[0.35em] uppercase font-bold mb-3">
            Welcome Back
          </p>

          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white">
            Access Your Account
          </h2>

          <p className="text-gray-400 mt-4 leading-7">
           Continue shopping with secure access to your account.
          </p>
        </header>

        <form onSubmit={handleLogin} className="space-y-5 relative z-10">
          <div className="input-group">
            <Mail className="input-icon" size={18} />
            <input
              id="emailOrPhone"
              name="emailOrPhone"
              type="text"
              autoComplete="username"
              placeholder="Email or Phone Number"
              className="input-field"
              value={formData.emailOrPhone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <Lock className="input-icon" size={18} />
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Password"
              className="input-field"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="flex justify-end">
            <Link
              to="/forgot-password"
              className="text-xs font-bold text-[#D4AF37] hover:text-[#151512] transition-colors"
            >
              Forgot Password?
            </Link>
          </div>

          <Button type="submit" disabled={loading} className="btn-main group">
            {loading ? (
              <span className="flex items-center gap-2 font-black">
                <Loader2 className="animate-spin" size={18} />
                Authenticating...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2 uppercase tracking-widest font-black">
                Login
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </span>
            )}
          </Button>
        </form>

        <footer className="mt-10 text-center relative z-10 space-y-4">
          <p className="text-[#594724] font-medium text-sm">
            Don&apos;t have an account?{" "}
            <Link
              to="/register"
              className="text-[#151512] font-bold hover:text-black transition-colors"
            >
              Join FashionHub
            </Link>
          </p>

          <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest">
            <ShieldCheck size={14} className="text-black" />
            Encrypted Secure Login
          </div>
        </footer>
      </motion.div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            .input-group {
              position: relative;
              height: 3.25rem;
              display: flex;
              align-items: center;
              width: 100%;
            }

            .input-icon {
              position: absolute;
              left: 1.25rem;
              color: #8A6A2F;
              z-index: 10;
              pointer-events: none;
            }

          .input-field{
width:100%;
height:58px;
border-radius:16px;
border:1px solid rgba(255,255,255,.08);
background:#101010;
padding-left:58px;
padding-right:18px;
color:white;
font-size:.95rem;
font-weight:500;
transition:.3s;
}

.input-field::placeholder{
color:#7f7f7f;
}

.input-field:focus{
border-color:#D4AF37;
background:#141414;
box-shadow:0 0 0 4px rgba(212,175,55,.12);
}
           .btn-main{
width:100%;
height:58px;
border-radius:16px !important;
background:#D4AF37 !important;
color:#111 !important;
font-weight:800 !important;
letter-spacing:.15em;
transition:.3s !important;
box-shadow:0 15px 35px rgba(212,175,55,.18);
}

.btn-main:hover{
background:#E6C65A !important;
transform:translateY(-3px);
box-shadow:0 22px 45px rgba(212,175,55,.30);
}

.btn-main:active{
transform:scale(.98);
}

            .btn-main:disabled {
              opacity: 0.8;
              cursor: not-allowed;
            }
          `,
        }}
      />
    </div>
  );
}
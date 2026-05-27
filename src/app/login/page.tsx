"use client";

import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import {
  ShieldCheck,
  Zap,
  Sparkles,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  CheckCircle2,
} from "lucide-react";

import { motion } from "framer-motion";
import toast from "react-hot-toast";

import { supabase } from "@/lib/supabaseClient";

export default function AuthPage() {
  const { loginUser, signupUser } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // CHECK SESSION
  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session) {
        router.push("/");
      }
    };

    checkSession();
  }, [router]);

  // GOOGLE LOGIN
  const handleGoogleLogin = async () => {
    try {
      setLoading(true);

      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        toast.error(error.message);
      }
    } catch (err: any) {
      toast.error("Google login failed");
    } finally {
      setLoading(false);
    }
  };

  // AUTH
  const handleAuth = async () => {
    if (!email.trim() || !password.trim()) {
      toast.error("Please fill all fields");
      return;
    }

    if (!email.includes("@")) {
      toast.error("Enter a valid email");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      // SIGNUP
      if (isSignup) {
        await signupUser(email, password);

        toast.success("Account created successfully");

        setTimeout(() => {
          setIsSignup(false);
        }, 1200);

        return;
      }

      // LOGIN
      const res = await loginUser(email, password);

      if (!res?.data?.user) {
        throw new Error("Invalid credentials");
      }

      const userId = res.data.user.id;

      // PROFILE
      const { data: profile, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", userId)
        .maybeSingle();

      if (error) throw error;

      toast.success("Login successful");

      setTimeout(() => {
        if (profile?.role === "admin") {
          router.push("/admin/dashboard");
        } else {
          router.push("/");
        }
      }, 1200);
    } catch (err: any) {
      console.error(err);
      toast.error(
        err?.message?.includes("Invalid")
          ? "Invalid email or password"
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] flex overflow-hidden">
      {/* LEFT SIDE */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-black items-center justify-center p-2">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <motion.div
            animate={{
              x: [0, 40, 0],
              y: [0, -40, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 10,
            }}
            className="absolute top-[-100px] left-[-100px] w-[350px] h-[350px] bg-blue-600/20 blur-3xl rounded-full"
          />

          <motion.div
            animate={{
              x: [0, -30, 0],
              y: [0, 30, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 12,
            }}
            className="absolute bottom-[-120px] right-[-100px] w-[350px] h-[350px] bg-cyan-500/10 blur-3xl rounded-full"
          />

          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-br from-[#050505] via-[#07111f] to-black" />
        </div>

        {/* CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 px-8 max-w-2xl"
        >
          {/* LOGO */}
          <Link href="/" className="inline-flex items-center gap-4 mb-10">
            <Image
              src="/images/logo.png"
              alt="Riya Electronics"
              width={60}
              height={60}
              className="object-cover rounded-3xl shadow-2xl"
            />

            <div>
              <h1 className="text-4xl font-black text-white tracking-tight">
                Riya
              </h1>

              <p className="text-gray-500 text-sm uppercase tracking-[0.25em]">
                Electronics
              </p>
            </div>
          </Link>

          <p className="text-lg text-gray-400 leading-relaxed max-w-xl mb-12">
            Premium gadgets, smart devices, and high-performance electronics —
            all in one seamless shopping experience.
          </p>

          {/* FEATURES */}
          <div className="space-y-5">
            {[
              {
                icon: ShieldCheck,
                title: "Secure Authentication",
                desc: "Advanced protection with encrypted authentication.",
                color: "blue",
              },
              {
                icon: Zap,
                title: "Fast Checkout Experience",
                desc: "Smooth ordering and real-time order tracking.",
                color: "cyan",
              },
              {
                icon: Sparkles,
                title: "Premium Electronics",
                desc: "Smartphones, laptops, accessories, gaming & more.",
                color: "purple",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.2,
                  duration: 0.5,
                }}
                whileHover={{
                  scale: 1.03,
                }}
                className="flex items-start gap-4 p-5 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl"
              >
                <div className="bg-white/10 p-3 rounded-2xl">
                  <item.icon className="text-white" />
                </div>

                <div>
                  <h3 className="text-white font-semibold">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 text-sm mt-1">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 relative">
        {/* Glow */}
        <div className="absolute w-[350px] h-[350px] bg-blue-500/10 blur-3xl rounded-full" />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full max-w-md relative z-10"
        >
          {/* MOBILE LOGO */}
          <div className="lg:hidden flex justify-center mb-10">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt="Riya Electronics"
                width={50}
                height={50}
                className="rounded-2xl"
              />

              <span className="text-3xl font-black">
                Riya
                <span className="text-blue-600">Electronics</span>
              </span>
            </Link>
          </div>

          {/* CARD */}
          <div className="relative rounded-[32px] p-[1px] bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 shadow-2xl">
            <div className="bg-white rounded-[32px] p-8 backdrop-blur-xl">
              {/* Heading */}
              <div className="mb-8">
                <motion.h1
                  key={isSignup ? "signup" : "login"}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-4xl font-black text-gray-900 mb-2"
                >
                  {isSignup ? "Create Account" : "Welcome Back"}
                </motion.h1>

                <p className="text-gray-500">
                  {isSignup
                    ? "Join Riya Electronics today"
                    : "Login to continue your shopping experience"}
                </p>
              </div>

              {/* FORM */}
              <div className="space-y-5">
                {/* EMAIL */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) =>
                      e.key === "Enter" && handleAuth()
                    }
                    disabled={loading}
                    className="w-full h-14 px-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300 focus:scale-[1.01]"
                  />
                </div>

                {/* PASSWORD */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Password
                  </label>

                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && handleAuth()
                      }
                      disabled={loading}
                      className="w-full h-14 px-4 pr-12 rounded-2xl border border-gray-200 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300 focus:scale-[1.01]"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                    >
                      {showPassword ? (
                        <EyeOff size={20} />
                      ) : (
                        <Eye size={20} />
                      )}
                    </button>
                  </div>
                </div>

                {/* REMEMBER */}
                {!isSignup && (
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 text-sm text-gray-600">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={() =>
                          setRememberMe(!rememberMe)
                        }
                        className="rounded"
                      />

                      Remember me
                    </label>

                    <button className="text-sm text-blue-600 font-medium hover:underline">
                      Forgot Password?
                    </button>
                  </div>
                )}

                {/* BUTTON */}
                <motion.button
                  whileHover={{
                    scale: 1.02,
                  }}
                  whileTap={{
                    scale: 0.98,
                  }}
                  onClick={handleAuth}
                  disabled={loading}
                  className="relative overflow-hidden w-full h-14 rounded-2xl bg-black text-white font-semibold flex items-center justify-center gap-2 hover:bg-blue-600 transition-all duration-300"
                >
                  <span className="absolute inset-0 bg-white/10 translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-1000" />

                  {loading ? (
                    <>
                      <Loader2
                        className="animate-spin"
                        size={18}
                      />
                      Processing...
                    </>
                  ) : (
                    <>
                      {isSignup ? "Create Account" : "Login"}

                      <ArrowRight size={18} />
                    </>
                  )}
                </motion.button>
              </div>

              {/* DIVIDER */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>

                <div className="relative flex justify-center">
                  <span className="bg-white px-4 text-sm text-gray-400">
                    OR
                  </span>
                </div>
              </div>

              {/* GOOGLE */}
              <motion.button
                whileHover={{
                  scale: 1.02,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full h-14 border border-gray-200 rounded-2xl flex items-center justify-center gap-3 font-medium hover:bg-gray-50 transition-all duration-300"
              >
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="google"
                  className="w-5 h-5"
                />

                Continue with Google
              </motion.button>

              {/* TOGGLE */}
              <p className="mt-6 text-center text-gray-500">
                {isSignup
                  ? "Already have an account?"
                  : "Don’t have an account?"}

                <button
                  onClick={() => setIsSignup(!isSignup)}
                  className="ml-2 text-blue-600 font-semibold hover:underline"
                >
                  {isSignup ? "Login" : "Create one"}
                </button>
              </p>

              {/* TRUST */}
              <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-400">
                <CheckCircle2 size={16} />

                Trusted by 10,000+ customers
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
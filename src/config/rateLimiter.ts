import { rateLimit } from "express-rate-limit";

const options = {
  standardHeaders: "draft-8" as const,
  legacyHeaders: false,
};

// 10 attempts per 15 minutes — brute force protection
export const loginLimiter = rateLimit({
  ...options,
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: { success: false, message: "Too many login attempts, please try again later" },
});

// 5 attempts per hour — each attempt creates a user + sends an email
export const registerLimiter = rateLimit({
  ...options,
  windowMs: 60 * 60 * 1000,
  limit: 5,
  message: { success: false, message: "Too many accounts created from this IP, please try again later" },
});

// 5 attempts per hour — each attempt sends an email
export const forgotPasswordLimiter = rateLimit({
  ...options,
  windowMs: 60 * 60 * 1000,
  limit: 5,
  message: { success: false, message: "Too many password reset requests, please try again later" },
});

// 5 attempts per hour — each attempt sends an email
export const resendOtpLimiter = rateLimit({
  ...options,
  windowMs: 60 * 60 * 1000,
  limit: 5,
  message: { success: false, message: "Too many resend requests, please try again later" },
});

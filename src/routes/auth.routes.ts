import { Router } from "express";
import {
  registerController,
  verifyEmailController,
  loginController,
  resendOtpController,
  forgotPasswordController,
  resetPasswordController,
  logoutController,
  refreshController,
} from "../controllers/auth.controller";
import {
  signupSchema,
  verifyEmailSchema,
  loginSchema,
  forgotPasswordSchema,
  resendVerificationSchema,
  resetPasswordSchema,
} from "../schemas/auth.schema";
import { validate } from "../middleware/validate";
import {
  loginLimiter,
  registerLimiter,
  forgotPasswordLimiter,
  resendOtpLimiter,
} from "../config/rateLimiter";

const router = Router();

router.post("/register", registerLimiter, validate(signupSchema), registerController);
router.post("/verify-email", validate(verifyEmailSchema), verifyEmailController);
router.post("/login", loginLimiter, validate(loginSchema), loginController);
router.post("/resend-otp", resendOtpLimiter, validate(resendVerificationSchema), resendOtpController);
router.post("/forgot-password", forgotPasswordLimiter, validate(forgotPasswordSchema), forgotPasswordController);
router.post("/reset-password", validate(resetPasswordSchema), resetPasswordController);
router.post("/logout", logoutController);
router.post("/refresh", refreshController);

export default router;

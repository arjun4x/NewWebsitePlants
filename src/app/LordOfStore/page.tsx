

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import styles from "./AdminLogin.module.css";
import axios from 'axios';
import { useRouter } from "next/navigation";
import {api} from '../utils/api';

interface PasswordFormData {
  email: string;
  password: string;
}

interface OTPFormData {
  otp: string;
}

export default function AdminLogin() {
  const [step, setStep] = useState<"password" | "otp">("password");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [submittedEmail, setSubmittedEmail] = useState("");
    const router = useRouter();

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    formState: { errors: passwordErrors },
    watch: watchPassword,
  } = useForm<PasswordFormData>({
    mode: "onChange",
  });

  const {
    register: registerOTP,
    handleSubmit: handleOTPSubmit,
    formState: { errors: otpErrors },
  } = useForm<OTPFormData>({
    mode: "onChange",
  });

  const onPasswordSubmit = async (data: PasswordFormData) => {
    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      console.log(process.env.NEXT_PUBLIC_lOCAL_URL);
      debugger


      const res = await api("api/login-password", {
      email: data.email,
      password: data.password,
      action: "password",
    });
//   const res = await axios.post(
//   `${process.env.NEXT_PUBLIC_lOCAL_URL}api/login-password`,
//   {
//     email: data.email,
//     password: data.password,
//     action: "password",
//   },
//   {
//     headers: {
//       "Content-Type": "application/json",
//       // "X-CSRF-Token": csrfToken || "",
//     },
//   }
// );
debugger
// Access the response data
// const result = res.data;

      // const responseData = await res.json();
      debugger
      
      if (res.status == 200) {
        debugger
        setStep("otp");
        setSubmittedEmail(data.email);
        setMessage({ 
          text: "OTP sent to your email. Please check your inbox.", 
          type: "success" 
        });
      } else {
        setMessage({ 
          text: "Authentication failed", 
          type: "error" 
        });
      }
    } catch (error) {
      setMessage({ 
        text: "Network error. Please try again.", 
        type: "error" 
      });
    } finally {
      setLoading(false);
    }
  };

  const onOTPSubmit = async (data: OTPFormData) => {
    setLoading(true);
    setMessage({ text: "", type: "" });

    try {



    const res = await api("api/verify-otp", {
      email:  submittedEmail,
      password: data.otp,
      // action: "password",
    });


      if (res) {
        setMessage({ 
          text: "Admin login successful! Redirecting...", 
          type: "success" 
        });

        router.push("/admin/dashboard");

      } else {
        setMessage({ 
          text:  "OTP verification failed", 
          type: "error" 
        });
      }
    } catch (error) {
      setMessage({ 
        text: "Network error. Please try again." , 
        type: "error" 
      });
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className={styles.container}>
      <div className={styles.loginContainer}>
        <h2 className={styles.title}>Admin Login</h2>
        
        <div className={styles.stepIndicator}>
          Step {step === "password" ? "1" : "2"} of 2:{" "}
          {step === "password" ? "Password Verification" : "OTP Verification"}
        </div>

        {step === "password" ? (
          <form onSubmit={handlePasswordSubmit(onPasswordSubmit)} noValidate>
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>
                Admin Email
              </label>
              <input
                type="email"
                id="email"
                className={`${styles.input} ${
                  passwordErrors.email ? styles.inputError : ""
                }`}
                onChange={(e)=>{setEmail(e.target.value)}}

                placeholder="Enter admin email"
                {...registerPassword("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address",
                  },
                  // validate: {
                  //   adminEmail: (value) =>
                  //     value.endsWith("@yourcompany.com") ||
                  //     "Only company admin emails are allowed",
                  // },
                })}
              />
              {passwordErrors.email && (
                <div className={styles.errorMessage}>
                  ⚠ {passwordErrors.email.message}
                </div>
              )}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="password" className={styles.label}>
                Password
              </label>
              <input
                type="password"
                id="password"
                className={`${styles.input} ${
                  passwordErrors.password ? styles.inputError : ""
                }`}
                placeholder="Enter your password"
                {...registerPassword("password", {
                  required: "Password is required",
                  minLength: {
                    value: 8,
                    message: "Password must be at least 8 characters",
                  },
                  validate: {
                    hasUpperCase: (value) =>
                      /[A-Z]/.test(value) ||
                      "Password must contain at least one uppercase letter",
                    hasLowerCase: (value) =>
                      /[a-z]/.test(value) ||
                      "Password must contain at least one lowercase letter",
                    hasNumber: (value) =>
                      /\d/.test(value) ||
                      "Password must contain at least one number",
                    hasSpecialChar: (value) =>
                      /[!@#$%^&*(),.?":{}|<>]/.test(value) ||
                      "Password must contain at least one special character",
                  },
                })}
              />
              {passwordErrors.password && (
                <div className={styles.errorMessage}>
                  ⚠ {passwordErrors.password.message}
                </div>
              )}
            </div>

            <div className={styles.formGroup}>
              <button
                type="submit"
                disabled={loading}
                className={`${styles.button} ${
                  loading ? styles.buttonLoading : ""
                }`}
              >
                {loading ? "Verifying..." : "Continue to OTP"}
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleOTPSubmit(onOTPSubmit)} noValidate>
            <div className={styles.formGroup}>
              <label className={styles.label}>
                OTP sent to: {submittedEmail}
              </label>
              <div className={styles.otpContainer}>
                <input
                  type="text"
                  className={`${styles.input} ${styles.otpInput} ${
                    otpErrors.otp ? styles.inputError : ""
                  }`}
                  placeholder="Enter 6-digit OTP"
                  maxLength={6}
                  {...registerOTP("otp", {
                    required: "OTP is required",
                    pattern: {
                      value: /^\d{6}$/,
                      message: "OTP must be exactly 6 digits",
                    },
                  })}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className={`${styles.button} ${styles.otpButton} ${
                    loading ? styles.buttonLoading : ""
                  }`}
                >
                  {loading ? "Verifying..." : "Verify OTP"}
                </button>
              </div>
              {otpErrors.otp && (
                <div className={styles.errorMessage}>
                  ⚠ {otpErrors.otp.message}
                </div>
              )}
            </div>

            <div className={styles.formGroup}>
              <button
                type="button"
                onClick={() => setStep("password")}
                className={styles.button}
                style={{
                  background: "transparent",
                  color: "#007BFF",
                  border: "2px solid #007BFF",
                }}
              >
                Back to Email
              </button>
            </div>
          </form>
        )}

        {message.text && (
          <div
            className={
              message.type === "error"
                ? styles.errorMessage
                : styles.successMessage
            }
            style={{ marginTop: "15px", fontSize: "14px" }}
          >
            {message.type === "error" ? "⚠" : "✅"} {message.text}
          </div>
        )}

        <div className={styles.securityNote}>
          🔒 Secure admin access. All activities are logged and monitored.
        </div>
      </div>
    </div>
  );
}

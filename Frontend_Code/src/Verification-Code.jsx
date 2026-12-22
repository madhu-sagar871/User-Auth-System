import React, { useRef, useState } from "react";
import "./Verification-Code.css";

const VerificationCode = ({ email = "", onVerified, onResend }) => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputsRef = useRef([]);

  const enteredOtp = otp.join("");

  const handleChange = (index, e) => {
    const value = e.target.value.replace(/[^0-9]/g, "").slice(-1);
    const nextOtp = [...otp];
    nextOtp[index] = value;
    setOtp(nextOtp);
    setStatus({ type: "", message: "" });

    if (value && index < 3) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData("text").replace(/[^0-9]/g, "").slice(0, 4);
    if (!pasted) return;
    e.preventDefault();

    const nextOtp = ["", "", "", ""];
    pasted.split("").forEach((digit, idx) => {
      nextOtp[idx] = digit;
    });
    setOtp(nextOtp);
    setStatus({ type: "", message: "" });

    const focusIndex = Math.min(pasted.length, 3);
    inputsRef.current[focusIndex]?.focus();
  };

  const handleVerify = async () => {
    if (enteredOtp.length !== 4 || isSubmitting) return;

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("http://localhost:8000/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          otp: enteredOtp,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setStatus({
          type: "error",
          message: data.detail || "Invalid or expired OTP.",
        });
        return;
      }

      setStatus({ type: "success", message: "OTP verified successfully." });
      onVerified?.(data);
    } catch {
      setStatus({
        type: "error",
        message: "Server se connect nahi ho paya. Dobara try karein.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendClick = async () => {
    setOtp(["", "", "", ""]);
    setStatus({ type: "", message: "" });
    inputsRef.current[0]?.focus();
    await onResend?.();
  };

  return (
    <div className="container3">
      <h2>Enter Verification Code</h2>
      <p>We have sent a code to {email || "your email id"}</p>

      <div className="code-box" onPaste={handlePaste}>
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputsRef.current[index] = el;
            }}
            className="code"
            type="text"
            maxLength={1}
            inputMode="numeric"
            value={digit}
            onChange={(e) => handleChange(index, e)}
            onKeyDown={(e) => handleKeyDown(index, e)}
          />
        ))}
      </div>

      {status.message && (
        <p className={status.type === "error" ? "error-text" : "success-text"}>
          {status.message}
        </p>
      )}

      <div className="footer">
        <p>
          Didn&apos;t get a code?{" "}
          <span className="resend" onClick={handleResendClick}>
            Click to Resend
          </span>
        </p>
        <button
          className="verify-button"
          onClick={handleVerify}
          disabled={enteredOtp.length !== 4 || isSubmitting}
        >
          {isSubmitting ? "Verifying..." : "verify"}
        </button>
      </div>
    </div>
  );
};

export default VerificationCode;

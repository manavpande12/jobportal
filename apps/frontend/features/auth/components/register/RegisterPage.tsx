"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { RoleType } from "@/common/types/role.types";
import VerifyEmail from "./VerifyEmail";
import OtpPage from "./OtpPage";
import CreateUser from "./CreateUser";

enum RegisterStep {
  VERIFY_EMAIL = 0,
  OTP = 1,
  CREATE_USER = 2,
}

const RegisterPage = () => {
  const searchParams = useSearchParams();
  const [step, setStep] = useState<RegisterStep>(RegisterStep.VERIFY_EMAIL);

  useEffect(() => {
    const requestedRole = searchParams.get("role");
    if (requestedRole === RoleType.RECRUITER || requestedRole === "RECRUITER") {
      sessionStorage.setItem("register_role", RoleType.RECRUITER);
    } else if (requestedRole === RoleType.JOB_SEEKER || requestedRole === "JOB_SEEKER") {
      sessionStorage.setItem("register_role", RoleType.JOB_SEEKER);
    }
  }, [searchParams]);

  useEffect(() => {
    const savedStep = Number(sessionStorage.getItem("register_step"));
    const savedEmail = sessionStorage.getItem("register_email");
    const otpVerified = sessionStorage.getItem("register_otp_verified") === "true";
    const rawTimestamp = sessionStorage.getItem("register_timestamp");
    const timestamp = rawTimestamp ? Number(rawTimestamp) : 0;
    const isExpired = timestamp > 0 && Date.now() - timestamp > 1000 * 60 * 10; // 10 min

    if (isExpired) {
      sessionStorage.removeItem("register_step");
      sessionStorage.removeItem("register_email");
      sessionStorage.removeItem("register_otp_verified");
      sessionStorage.removeItem("register_timestamp");
      setStep(RegisterStep.VERIFY_EMAIL);
      return;
    }
    if (!savedEmail) {
      setStep(RegisterStep.VERIFY_EMAIL);
      return;
    }
    if (savedStep === RegisterStep.CREATE_USER && !otpVerified) {
      setStep(RegisterStep.OTP);
      return;
    }
    if (otpVerified && savedEmail) {
      setStep(RegisterStep.CREATE_USER);
      return;
    }
    const isValidStep = Object.values(RegisterStep).includes(savedStep as RegisterStep);
    if (isValidStep) {
      setStep(savedStep as RegisterStep);
      return;
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem("register_step", step.toString());
  }, [step]);

  return (
    <>
      {step === RegisterStep.VERIFY_EMAIL && <VerifyEmail onNext={() => setStep(RegisterStep.OTP)} />}
      {step === RegisterStep.OTP && (
        <OtpPage
          onNext={() => setStep(RegisterStep.CREATE_USER)}
          onChange={() => {
            sessionStorage.clear();
            setStep(RegisterStep.VERIFY_EMAIL);
          }}
        />
      )}
      {step === RegisterStep.CREATE_USER && (
        <CreateUser
          onChange={() => {
            sessionStorage.clear();
            setStep(RegisterStep.VERIFY_EMAIL);
          }}
        />
      )}
    </>
  );
};

export default RegisterPage;

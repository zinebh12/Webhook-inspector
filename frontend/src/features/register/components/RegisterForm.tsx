"use client";

import { useRouter } from "next/navigation";
import { useRegister } from "../hooks/use-register.hook";
import { useState } from "react";
import FormButton from "@/components/ui/FormButton";
import FormHeader from "@/components/ui/FormHeader";
import Input from "@/components/ui/Input";

import type { SetErrors, RegisterError } from "@/types/auth.types";

const RegisterForm = () => {
  const router = useRouter();

  const [errors, setErrors] = useState<SetErrors>({});
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const registerMutation = useRegister();

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setErrors({});

    registerMutation.mutate(formData, {
      onSuccess() {
        router.push("/login");
      },
      onError(error) {
        const apiError = error as RegisterError;
        switch (error.message) {
          case "User already exists":
            setErrors({
              email: "Email already exists!.",
            });
            break;

          case "Validation failed":
            if (apiError.details?.email) {
              setErrors({
                email: "Invalid email format",
              });
            }
            if (apiError.details?.password) {
              setErrors({
                password: "Use a stronger password",
              });
            }
            break;

          case "Failed to register user":
            setErrors({
              general: "Something went wrong. Please try again later.",
            });
            break;

          default:
            setErrors({
              general: "Unable to create your account. Please try again.",
            });
        }
      },
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex justify-center w-full max-w-md h-full lg:h-screen flex-col gap-6 rounded-2xl p-8 lg:p-0 text-white"
    >
      {/* Logo and branding */}
      <FormHeader />
      <div className="h-px bg-linear-r from-transparent via-blue-800 to-transparent" />

      {/* Heading */}
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold tracking-tight">
          Create your account
        </h2>
        <p className="text-sm text-slate-400">
          Start inspecting your webhooks in real time.
        </p>
        {errors.general && (
          <p className="text-sm text-red-600">{errors.general}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <Input
          label="Email address"
          type="email"
          name="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={(e) => {
            setFormData({ ...formData, email: e.target.value });
            setErrors({ ...errors, email: "" });
          }}
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-600">{errors.email}</p>
        )}
      </div>

      {/* Password */}
      <div>
        <Input
          label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="Enter a password"
          value={formData.password}
          onChange={(e) => {
            setFormData({ ...formData, password: e.target.value });
            setErrors({ ...errors, password: "" });
          }}
        />
        {errors.password && (
          <p className="mt-1 text-xs text-red-600">{errors.password}</p>
        )}
      </div>
      {/* Submit */}
      <FormButton BtnFunction={"Create an account"} />

      <p className="text-center text-sm text-slate-400">
        Already have an account?{" "}
        <a
          href="/login"
          className="font-medium text-text-pinkest transition hover:text-text-secondary hover:underline"
        >
          Log in
        </a>
      </p>

      <p className="text-center text-xs text-text-muted">
        Built for developers. Designed for debugging.
      </p>
    </form>
  );
};

export default RegisterForm;

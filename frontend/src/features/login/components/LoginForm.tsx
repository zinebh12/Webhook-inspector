"use client";

import { useRouter } from "next/navigation";
import { useLogin } from "../hooks/use-login.hook";
import { useState } from "react";
import FormButton from "@/components/ui/FormButton";
import FormHeader from "@/components/ui/FormHeader";
import Input from "@/components/ui/Input";

import type { SetErrors } from "@/types/auth.types";
import { loginSchema } from "@/schema/auth.schema";

import z from "zod";

const LoginForm = () => {
  const router = useRouter();

  const [errors, setErrors] = useState<SetErrors>({});
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const loginMutation = useLogin();

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setErrors({});

    const result = loginSchema.safeParse(formData);

    if (!result.success) {
      const tree = z.treeifyError(result.error);

      setErrors({
        email: tree.properties?.email?.errors?.[0],
        password: tree.properties?.password?.errors?.[0],
      });

      return;
    }

    loginMutation.mutate(formData, {
      onSuccess() {
        router.push("/dashboard");
      },
      onError() {
        setErrors({ general: "Invalid email or password" });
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
          Log into your account
        </h2>
        <p className="text-sm text-slate-400">
          Continue inspecting your webhooks in real time.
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
          placeholder="Enter your password"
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
      <FormButton BtnFunction={"Login"} />

      <p className="text-center text-sm text-slate-400">
        {`Don't have an account?`}{" "}
        <a
          href="/register"
          className="font-medium text-text-pinkest transition hover:text-text-secondary hover:underline"
        >
          Sign up
        </a>
      </p>

      <p className="text-center text-xs text-text-muted">
        Built for developers. Designed for debugging.
      </p>
    </form>
  );
};

export default LoginForm;

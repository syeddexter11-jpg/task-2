"use client";

import { useState } from "react";
import FormInput from "./FormInput";

export default function Form() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [errors, setErrors] = useState<any>({});
  const [success, setSuccess] = useState("");

  // 🔍 Validation
  const validate = () => {
    let newErrors: any = {};

    // Full Name
    if (!form.name.trim()) {
      newErrors.name = "Full name is required";
    }

    // Email
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }

    // Phone
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10,15}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid phone number (10–15 digits)";
    }

    // Password
    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 🚀 Submit
  const handleSubmit = (e: any) => {
    e.preventDefault();
    setSuccess("");

    if (validate()) {
      setSuccess("🎉 Form submitted successfully!");
      setForm({
        name: "",
        email: "",
        phone: "",
        password: "",
      });
    }
  };

  return (
    <div className="w-full max-w-lg bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-md border border-gray-200">
      {/* Heading */}
      <h2 className="text-xl font-semibold mb-6 text-gray-800 text-center">
        User Registration
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Full Name */}
        <FormInput
          label="Full Name"
          value={form.name}
          onChange={(val) => setForm({ ...form, name: val })}
          error={errors.name}
        />

        {/* Email */}
        <FormInput
          label="Email Address"
          type="email"
          value={form.email}
          onChange={(val) => setForm({ ...form, email: val })}
          error={errors.email}
        />

        {/* Phone */}
        <FormInput
          label="Phone Number"
          type="tel"
          value={form.phone}
          onChange={(val) => setForm({ ...form, phone: val })}
          error={errors.phone}
        />

        {/* Password */}
        <FormInput
          label="Password"
          type="password"
          value={form.password}
          onChange={(val) => setForm({ ...form, password: val })}
          error={errors.password}
        />

        {/* Submit */}
        <button
          type="submit"
          className="mt-2 py-3 rounded-xl bg-gray-900 text-white text-sm font-medium
                     hover:bg-indigo-600 transition-all duration-300
                     active:scale-[0.98]"
        >
          Submit
        </button>

        {/* Success */}
        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 text-sm p-3 rounded-xl text-center">
            {success}
          </div>
        )}
      </form>
    </div>
  );
}

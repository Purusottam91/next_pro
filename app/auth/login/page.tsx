"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import Navbar from "@/app/Navbar";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("❌ Invalid email")
        .required("⚠️ Email is required"),
      password: Yup.string().required("⚠️ Password is required"),
    }),
    onSubmit: async (values) => {
      try {
        // ✅ Send login request to backend
        const response = await fetch("http://localhost:5000/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });

        const data = await response.json();

        if (response.ok) {
          alert(`✅ Welcome back, ${data.name}!`);
          // Store logged-in user info
          localStorage.setItem("loggedInUser", JSON.stringify(data));
          router.push("/dashboard");
        } else {
          alert("❌ " + data.message); // Backend sends error message
        }
      } catch (err: any) {
        alert("❌ Login failed: " + err.message);
      }
    },
  });

  return (
    <>
      <Navbar />
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <form
          onSubmit={formik.handleSubmit}
          className="bg-white p-6 rounded-lg shadow-md w-80"
        >
          <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

          {/* Email Input */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
            className="w-full p-2 border rounded mb-2"
          />
          {formik.touched.email && formik.errors.email && (
            <p className="text-red-500 text-sm">{formik.errors.email}</p>
          )}

          {/* Password Input */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.password}
            className="w-full p-2 border rounded mb-2"
          />
          {formik.touched.password && formik.errors.password && (
            <p className="text-red-500 text-sm">{formik.errors.password}</p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
          >
            Login
          </button>

          <div className="mt-3 text-center">
            <span className="text-gray-600">Don’t have an account? </span>
            <a href="/auth/register" className="text-blue-600 hover:underline">
              Register
            </a>
          </div>
        </form>
      </div>
    </>
  );
}

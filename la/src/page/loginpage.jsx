import { useState } from "react";

export default function LoginPage({ setPage, handleLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="max-w-md mx-auto p-6 shadow-lg bg-white rounded-xl">
      <h2 className="text-2xl font-bold text-purple-600 mb-4">Login</h2>

      <input
        type="email"
        placeholder="Email"
        className="w-full border p-2 rounded mb-3"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full border p-2 rounded mb-3"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="w-full bg-purple-600 text-white py-2 rounded-lg"
        onClick={() => handleLogin(email, password)}
      >
        Login
      </button>

      <p className="mt-3 text-sm">
        Don't have an account?{" "}
        <span className="text-purple-600 cursor-pointer" onClick={() => setPage("signup")}>
          Signup
        </span>
      </p>
    </div>
  );
}

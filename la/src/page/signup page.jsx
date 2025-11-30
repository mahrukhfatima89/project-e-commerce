import { useState } from "react";

export default function SignupPage({ setPage, handleSignup }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="max-w-md mx-auto p-6 shadow-lg bg-white rounded-xl">
      <h2 className="text-2xl font-bold text-purple-600 mb-4">Signup</h2>

      <input
        type="text"
        placeholder="Name"
        className="w-full border p-2 rounded mb-3"
        onChange={(e) => setName(e.target.value)}
      />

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
        onClick={() => handleSignup(name, email, password)}
      >
        Signup
      </button>

      <p className="mt-3 text-sm">
        Already have an account?{" "}
        <span className="text-purple-600 cursor-pointer" onClick={() => setPage("login")}>
          Back to Login
        </span>
      </p>
    </div>
  );
}

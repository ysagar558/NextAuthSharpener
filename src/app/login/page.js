
"use client";

import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    <div className="auth-container">
      <div className="auth-form">
        <h1>Login</h1>

        <button onClick={() => signIn("github", {
          callbackUrl: "/dashboard",
        })}>
          Login with GitHub
        </button>
      </div>
    </div>
  );
}

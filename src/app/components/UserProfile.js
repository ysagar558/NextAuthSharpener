
"use client";

import { useSession, signOut } from "next-auth/react";

export default function UserProfile() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <p>Loading session...</p>;
  }

  if (status === "unauthenticated") {
    return <p>You are not logged in.</p>;
  }

  return (
    <div>
      <h1>Welcome {session.user.name}</h1>

      <img
        src={session.user.image}
        alt="Profile"
        width="100"
      />

      <p>Email: {session.user.email}</p>

      <button onClick={() => signOut({
        callbackUrl: "/login",
      })}>
        Logout
      </button>
    </div>
  );
}

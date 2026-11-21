"use client";

import Link from "next/link";
import { useState } from "react";
import { useUserAuth } from "./_utils/auth-context";

export default function Week9Page() {
  const { user, gitHubSignIn, firebaseSignOut } = useUserAuth();
  const [message, setMessage] = useState("");

  async function handleLogin() {
    try {
      setMessage("Opening GitHub...");
      await gitHubSignIn();
      setMessage("Login successful!");
    } catch (error) {
      console.log(error);
      setMessage(error.message);
    }
  }

  async function handleLogout() {
    await firebaseSignOut();
  }

  return (
    <main className="p-5">
      <h1 className="text-3xl font-bold mb-5">
        Shopping List
      </h1>

      {!user ? (
        <>
          <p className="mb-4">
            Please log in to continue.
          </p>

          <button
            onClick={handleLogin}
            className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
          >
            Login with GitHub
          </button>

          <p className="mt-4">
            {message}
          </p>
        </>
      ) : (
        <>
          <p>
            Welcome, {user.displayName} ({user.email})
          </p>

          <Link
            href="/week-9/shopping-list"
            className="text-blue-500 underline block my-4"
          >
            Go to Shopping List
          </Link>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </>
      )}
    </main>
  );
}
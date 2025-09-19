"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname(); // yaha se current page ka path milta hai

  return (
    <nav className="flex justify-between p-4 bg-gray-900 text-white">
      {/* <h1 className="text-xl font-bold">MyApp</h1> */}
      <Link href="/" className="text-xl font-bold">
      MyApp
      </Link>
      <div>
        {pathname === "/auth/login" ? (
          <Link href="/auth/register" className="px-4 py-2">Register</Link>
        ) : pathname === "/auth/register" ? (
          <Link href="/auth/login" className="px-4 py-2">Login</Link>
        ) : (
          <>
            <Link href="auth/login" className="px-4 py-2">Login</Link>
            <Link href="auth/register" className="px-4 py-2">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

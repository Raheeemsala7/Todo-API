import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 flex justify-center items-center">
        <div className="flex gap-3 items-center">
          <Link href={"/auth/login"}  className={cn(buttonVariants())}>
            Sign in
          </Link>
          <Link href={"/auth/register"}  className={cn(buttonVariants())}>
            Sign up
          </Link>
          <Link href={"/auth/forgot-password"}  className={cn(buttonVariants())}>
            Forgot Password
          </Link>
          <Link href={"/auth/reset-password"}  className={cn(buttonVariants())}>
            Reset Password
          </Link>
        </div>
      </div>
    </>
  );
}

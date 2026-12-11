import Image from "next/image";
import Link from "next/link";
import { signInAction, signInDemoAction } from "@/app/auth/actions";
import { PasswordInput } from "@/components/password-input";

type LoginPageProps = {
  searchParams: Promise<{
    error?: string;
    message?: string;
    redirectTo?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const redirectTo = params.redirectTo ?? "/dashboard";

  return (
    <main className="thayyib-auth flex min-h-screen items-center justify-center bg-background px-4 py-6 sm:py-10">
      <section className="w-full max-w-md rounded-xl border border-border bg-white p-6 shadow-sm backdrop-blur-xl sm:p-8">
        <div className="text-center">
          <Image
            alt="Thayyib"
            className="mx-auto h-16 w-auto object-contain sm:h-20"
            height={326}
            priority
            src="/brand/thayyib-logo-horizontal.png"
            width={928}
          />
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-primary">
            Thayyib
          </h1>
          <p className="mt-2 text-slate-600">Stay halal audit-ready</p>
        </div>

        {params.error && (
          <div className="mt-6 rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-danger">
            {params.error}
          </div>
        )}
        {params.message && (
          <div className="mt-6 rounded-lg border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-success">
            {params.message}
          </div>
        )}

        <form action={signInAction} className="mt-8 space-y-5">
          <input name="redirectTo" type="hidden" value={redirectTo} />
          <label className="block">
            <span className="text-sm font-semibold text-slate-900">
              Email Address
            </span>
            <input
              className="mt-2 h-12 w-full rounded-lg border border-border px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
              name="email"
              placeholder="user@company.com"
              required
              type="email"
            />
          </label>

          <PasswordInput
            action={
              <Link
                className="text-primary hover:text-primary-dark"
                href="/forgot-password"
              >
                Forgot password?
              </Link>
            }
            label="Password"
            name="password"
            placeholder="Password"
          />

          <label className="flex items-center gap-3 text-sm text-slate-600">
            <input className="h-4 w-4 rounded border-border accent-primary" type="checkbox" />
            Remember this device
          </label>

          <button
            className="flex h-12 w-full items-center justify-center rounded-lg bg-primary text-sm font-semibold text-white transition hover:bg-primary-dark"
            type="submit"
          >
            Login
          </button>
        </form>

        <div className="my-5 flex items-center gap-3 text-xs text-slate-500">
          <span className="h-px flex-1 bg-border" />
          <span>or</span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <form action={signInDemoAction}>
          <input name="redirectTo" type="hidden" value={redirectTo} />
          <button
            className="flex h-12 w-full items-center justify-center rounded-lg border border-primary/40 bg-primary-soft text-sm font-semibold text-primary transition hover:border-primary hover:bg-primary hover:text-[#070b0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            type="submit"
          >
            Continue with Demo Account
          </button>
          <p className="mt-2 text-center text-xs text-slate-500">
            Instant access as{" "}
            <span className="font-medium text-slate-700">
              thayyib.demo.2026@gmail.com
            </span>
          </p>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          New to Thayyib?{" "}
          <Link className="font-semibold text-primary hover:text-primary-dark" href="/register">
            Create an account
          </Link>
        </p>

        <p className="mt-8 text-center text-sm leading-6 text-slate-600">
          Need help accessing your account?
          <br />
          <a className="font-semibold text-primary hover:text-primary-dark" href="#">
            Contact Support
          </a>
        </p>
      </section>
    </main>
  );
}

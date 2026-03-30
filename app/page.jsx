import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-xl rounded-3xl bg-white p-10 text-center shadow-xl space-y-6">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Welcome to</p>
          <h1 className="mt-2 text-4xl font-semibold text-slate-900">QMS Pilot</h1>
          <p className="mt-4 text-base text-slate-600">
            Whats up! This is a demo of a quality management portal built with Next.js. Please click the button below to go to the login page and explore the features of the application.
          </p>
        </div>

        <div className="flex flex-col items-center gap-3">
          <Link
            href="/login"
            className="inline-flex h-12 items-center justify-center rounded-full bg-[#0065c4] px-8 text-sm font-semibold text-white shadow hover:bg-[#0054a3]"
          >
            Go to Login
          </Link>
          <p className="text-xs text-slate-500">
            Demo credentials: <strong>admin@example.com</strong> / <strong>password</strong>
          </p>
        </div>
      </div>
    </main>
  );
}

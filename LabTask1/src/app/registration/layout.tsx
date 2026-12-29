import Link from "next/link";

export default function RegistrationLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <nav className="nav">
        <span className="brand">AIUB Registration</span>
        <Link href="/registration">Home</Link>
        <Link href="/registration/courses">Courses</Link>
        <Link href="/registration/register">Register</Link>
      </nav>
      <main className="container">{children}</main>
    </div>
  );
}

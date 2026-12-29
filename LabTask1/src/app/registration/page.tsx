import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function HomePage() {
  return (
    <div>
      <div className="card">
        <h1>Welcome, {student.name}</h1>
        <p><b>Student ID:</b> {student.id}</p>
        <p><b>Completed courses:</b> {student.completed.join(", ")}</p>
      </div>

      <div className="card">
        <h2>Registration rules (checked in this order)</h2>
        <ol>
          <li><b>No duplicate:</b> you cannot take a course twice.</li>
          <li><b>Prerequisite:</b> every prerequisite must be in your completed courses.</li>
          <li><b>Seat limit:</b> the course must have fewer than {MAX_SEATS} students.</li>
          <li><b>Credit limit:</b> total registered credits must be {MAX_CREDITS} or less.</li>
        </ol>
        <Link href="/registration/register" className="btn">Start Registration</Link>
      </div>
    </div>
  );
}

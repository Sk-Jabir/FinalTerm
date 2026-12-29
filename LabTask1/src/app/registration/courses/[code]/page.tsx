import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <div className="card">
      <h1>{course.code} - {course.name}</h1>
      <p><b>Credits:</b> {course.credits}</p>
      <p><b>Prerequisite:</b> {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</p>
      <p>
        <b>Seats:</b> {course.enrolled} / {MAX_SEATS}{" "}
        {course.enrolled >= MAX_SEATS ? (
          <span className="full">FULL</span>
        ) : (
          <span className="left">{MAX_SEATS - course.enrolled} seats left</span>
        )}
      </p>
      <p>
        {missing === undefined ? (
          <span className="badge-ok">Eligible</span>
        ) : (
          <span className="badge-no">Not eligible: missing {missing}</span>
        )}
      </p>
      <Link href="/registration/courses">&larr; Back to courses</Link>
    </div>
  );
}

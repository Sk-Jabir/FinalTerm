"use client";

import { useState } from "react";
import { initialCourses, student, MAX_CREDITS, MAX_SEATS, Course } from "../data";

type Message = { text: string; type: "success" | "error" } | null;

type CourseRowProps = {
  course: Course;
  onTake: (code: string) => void;
};

function CourseRow({ course, onTake }: CourseRowProps) {
  const isFull = course.enrolled >= MAX_SEATS;
  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</td>
      <td>
        {course.enrolled} / {MAX_SEATS}{" "}
        {isFull ? (
          <span className="full">FULL</span>
        ) : (
          <span className="left">{MAX_SEATS - course.enrolled} seats left</span>
        )}
      </td>
      <td>
        <button className="btn btn-take" onClick={() => onTake(course.code)}>Take</button>
      </td>
    </tr>
  );
}

type RegisteredListProps = {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
};

function RegisteredList({ registered, totalCredits, onDrop }: RegisteredListProps) {
  return (
    <div className="card">
      <h2>Registered Courses</h2>
      {registered.length === 0 ? (
        <p className="empty">No courses registered yet.</p>
      ) : (
        <table>
          <tbody>
            {registered.map((c) => (
              <tr key={c.code}>
                <td>{c.code}</td>
                <td>{c.name}</td>
                <td>{c.credits} cr</td>
                <td>
                  <button className="btn btn-drop" onClick={() => onDrop(c.code)}>Drop</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="total">Total credits: {totalCredits} / {MAX_CREDITS}</p>
    </div>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // Rule 1: no duplicate
    if (registered.some((r) => r.code === code)) {
      setMessage({ text: `You have already taken ${course.code}.`, type: "error" });
      return;
    }

    // Rule 2: prerequisite (must be in COMPLETED courses only)
    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing !== undefined) {
      setMessage({
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missing}.`,
        type: "error",
      });
      return;
    }

    // Rule 3: seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({ text: `${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`, type: "error" });
      return;
    }

    // Rule 4: credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    // All rules passed
    setRegistered([...registered, course]);
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c)));
    setMessage({ text: `${course.code} registered successfully.`, type: "success" });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((r) => r.code !== code));
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setMessage({ text: `${code} dropped successfully.`, type: "success" });
  }

  return (
    <div>
      {message && (
        <div className={message.type === "success" ? "msg msg-success" : "msg msg-error"}>
          {message.text}
        </div>
      )}

      <RegisteredList registered={registered} totalCredits={totalCredits} onDrop={handleDrop} />

      <div className="card">
        <h1>Register Courses</h1>
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Credits</th>
              <th>Prerequisite</th>
              <th>Seats</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <CourseRow key={c.code} course={c} onTake={handleTake} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

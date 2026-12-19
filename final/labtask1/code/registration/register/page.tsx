"use client";

import { useState } from "react";
import { student, initialCourses, MAX_CREDITS, MAX_SEATS, type Course } from "../data";

type Message = { text: string; type: "success" | "error" } | null;

/* ---------- Components ---------- */

type CourseRowProps = { course: Course; onTake: (code: string) => void };

function CourseRow({ course, onTake }: CourseRowProps) {
  const full = course.enrolled >= MAX_SEATS;
  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</td>
      <td>
        {course.enrolled} / {MAX_SEATS}{" "}
        {full ? (
          <span className="full">FULL</span>
        ) : (
          <span className="left">({MAX_SEATS - course.enrolled} seats left)</span>
        )}
      </td>
      <td>
        <button className="reg-btn" onClick={() => onTake(course.code)}>Take</button>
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
    <div className="reg-card">
      <h2 style={{ marginTop: 0 }}>Registered courses</h2>
      {registered.length === 0 ? (
        <p className="muted">No courses registered yet.</p>
      ) : (
        <ul className="reg-list">
          {registered.map((c) => (
            <li key={c.code}>
              <span>{c.code} ({c.credits} cr)</span>
              <button className="reg-btn drop" onClick={() => onDrop(c.code)}>Drop</button>
            </li>
          ))}
        </ul>
      )}
      <p className="total">Total credits: {totalCredits} / {MAX_CREDITS}</p>
    </div>
  );
}

/* ---------- Page ---------- */

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  const showError = (text: string) => setMessage({ text, type: "error" });

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // Rule 1: no duplicate
    if (registered.some((r) => r.code === code)) {
      showError(`You have already taken ${code}.`);
      return;
    }
    // Rule 2: prerequisite
    if (!course.prereq.every((p) => student.completed.includes(p))) {
      const missing = course.prereq.find((p) => !student.completed.includes(p));
      showError(`Cannot take ${code}. Prerequisite not completed: ${missing}.`);
      return;
    }
    // Rule 3: seat limit
    if (course.enrolled >= MAX_SEATS) {
      showError(`${code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`);
      return;
    }
    // Rule 4: credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      showError(`Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`);
      return;
    }

    // Success: immutable updates
    setRegistered([...registered, { ...course, enrolled: course.enrolled + 1 }]);
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c)));
    setMessage({ text: `${code} registered successfully.`, type: "success" });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((r) => r.code !== code));
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setMessage({ text: `${code} dropped.`, type: "success" });
  }

  return (
    <>
      <h1>Register courses</h1>

      <div className={`msg ${message ? message.type : ""}`}>
        {message ? message.text : "Click Take to register for a course."}
      </div>

      <div className="reg-split">
        <table className="reg-table">
          <thead>
            <tr>
              <th>Code</th><th>Name</th><th>Cr</th><th>Prerequisite</th><th>Seats</th><th></th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <CourseRow key={c.code} course={c} onTake={handleTake} />
            ))}
          </tbody>
        </table>

        <RegisteredList registered={registered} totalCredits={totalCredits} onDrop={handleDrop} />
      </div>
    </>
  );
}
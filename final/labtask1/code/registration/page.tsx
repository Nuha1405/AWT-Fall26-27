
import Link from "next/link";
import { student } from "./data";

export default function HomePage() {
  return (
    <div>
      <h1>AIUB Course Registration System</h1>

      <h2>Welcome, {student.name}!</h2>

      <p>Student ID: {student.id}</p>

      <h3>Completed Courses</h3>

      <ul>
        {student.completed.map((course) => (
          <li key={course}>{course}</li>
        ))}
      </ul>

      <h2>Registration Rules</h2>

      <ol>
        <li>You cannot register for the same course twice.</li>
        <li>You must complete all prerequisites.</li>
        <li>Maximum students per course is 40.</li>
        <li>Your total registered credits cannot exceed 17.</li>
      </ol>

      <Link href="/registration/courses">
        <button>View Available Courses</button>
      </Link>
    </div>
  );
}

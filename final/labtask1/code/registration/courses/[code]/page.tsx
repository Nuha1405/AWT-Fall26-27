
import { initialCourses, student, MAX_SEATS } from "../../data";
import { notFound } from "next/navigation";

export default async function CourseDetails({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  // Find the selected course
  const course = initialCourses.find(
    (c) => c.code.replace(" ", "-") === code
  );

  // If course does not exist
  if (!course) {
    notFound();
  }

  // Check prerequisites
  const eligible = course.prereq.every((p) =>
    student.completed.includes(p)
  );

  // Find missing prerequisite
  const missing = course.prereq.find(
    (p) => !student.completed.includes(p)
  );

  return (
    <div>
      <h1>Course Details</h1>

      <h2>{course.name}</h2>

      <p>Course Code: {course.code}</p>

      <p>Credits: {course.credits}</p>

      <p>
        Prerequisite:{" "}
        {course.prereq.length > 0
          ? course.prereq.join(", ")
          : "None"}
      </p>

      <p>Seats: {course.enrolled}/{MAX_SEATS}</p>

      {eligible ? (
        <h3 style={{ color: "green" }}>
          Eligible
        </h3>
      ) : (
        <h3 style={{ color: "red" }}>
          Not eligible: missing {missing}
        </h3>
      )}
    </div>
  );
}

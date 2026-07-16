import Link from "next/link";
import { getAllStudents } from "../../data/students";

export default function StudentsPage() {
  const students = getAllStudents();

  return (
    <div>
      <div className="card">
        <h1>Students</h1>
      </div>
      <div className="student-grid">
        {students.map((student) => (
          <div key={student.id} className="student-card">
            <h3>{student.name}</h3>
            <p>{student.course}</p>
            <p>{student.year}</p>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: "1.5rem" }}>
        <Link href="/students/profile">View Student Profile &rarr;</Link>
      </div>

    </div>
  );
}

import Link from "next/link";
import { getAllStudents } from "../../../data/students";

export default function StudentProfilePage() {
  const student = getAllStudents()[0];

  return (
    <div>
      
      <div className="card">
        <h1>Student Profile</h1>
        <div className="detail-row">
          <span className="detail-label">Name</span>
          <span>{student.name}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Course</span>
          <span>{student.course}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Year Level</span>
          <span>{student.year}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Email</span>
          <span>{student.email}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Address</span>
          <span>{student.address}</span>
        </div>
      </div>
    </div>
  );
}

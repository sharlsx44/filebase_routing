import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <div className="card">
        <h1>Student Information Portal</h1>
        <p>
          Welcome to the Student Information Portal!
        </p>
        <p>Use the navigation bar above, or the quick links below:</p>
        <ul>
          <li>
            <Link href="/about">About this project</Link>
          </li>
          <li>
            <Link href="/students">Browse the student list</Link>
          </li>
          <li>
            <Link href="/contact">Contact page</Link>
          </li>
        </ul>
      </div>

      
    </div>
  );
}

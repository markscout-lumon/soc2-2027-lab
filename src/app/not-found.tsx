import Link from "next/link";

export default function NotFound() {
  return (
    <div className="not-found">
      <h1>Page not found</h1>
      <p>
        That route is not part of this lab. Use the menu to open criteria, the lab
        example, or the mock report.
      </p>
      <div className="start-strip-actions">
        <Link className="button-link" href="/">
          Back to lab overview
        </Link>
        <Link href="/criteria" className="text-sm">
          Open criteria docs
        </Link>
      </div>
    </div>
  );
}

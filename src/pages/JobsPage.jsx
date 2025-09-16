import { useEffect, useState } from "react";
import JobListings from "../components/JobListings";
import Spinner from "../components/Spinner";

export default function JobsPage() {
  const [jobs, setJobs] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/jobs?_sort=id&_order=desc");
        const data = await res.json();
        setJobs(data);
      } catch {
        setJobs([]);
      }
    })();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 my-10">
      <h1 className="text-2xl font-bold mb-6">All Jobs</h1>
      {jobs === null ? <Spinner /> : <JobListings jobs={jobs} />}
    </div>
  );
}

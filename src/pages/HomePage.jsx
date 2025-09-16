import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Card from "../components/Card";
import JobListings from "../components/JobListings";
import Spinner from "../components/Spinner";

export default function HomePage() {
  const [jobs, setJobs] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/jobs?_limit=3");
        const data = await res.json();
        setJobs(data);
      } catch {
        setJobs([]);
      }
    })();
  }, []);

  return (
    <>
      <Hero />

      {/* 2 cards */}
      <section className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 my-10 px-6">
        <Card className="bg-gray-100">
          <h3 className="text-xl font-semibold mb-2">For Developers</h3>
          <p className="text-gray-600">
            Browse our React jobs and start your career today
          </p>
          <Link
            to="/jobs"
            className="mt-4 inline-block bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
          >
            Browse Jobs
          </Link>
        </Card>

        <Card className="bg-indigo-100">
          <h3 className="text-xl font-semibold mb-2">For Employers</h3>
          <p className="text-gray-600">
            List your job to find the perfect developer for the role
          </p>
          <Link
            to="/add-job"
            className="mt-4 inline-block bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          >
            Add Job
          </Link>
        </Card>
      </section>

      {/* Recent Jobs */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-center mb-8">Recent Jobs</h2>
          {jobs === null ? <Spinner /> : <JobListings jobs={jobs} />}
          <div className="text-center mt-6">
            <Link
              to="/jobs"
              className="px-6 py-2 bg-gray-900 text-white rounded hover:bg-gray-800"
            >
              View All Jobs
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

import JobListing from "./JobListing";

export default function JobListings({ jobs = [] }) {
  if (!jobs.length) {
    return (
      <div className="text-center text-gray-500">No jobs available.</div>
    );
  }
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {jobs.map((j) => (
        <JobListing key={j.id} job={j} />
      ))}
    </div>
  );
}

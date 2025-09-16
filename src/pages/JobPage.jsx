import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FaMapMarkerAlt } from "react-icons/fa";
import Spinner from "../components/Spinner";
import { toast } from "react-toastify";

export default function JobPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const [job, setJob] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`/api/jobs/${id}`);
        if (!res.ok) throw new Error("Job not found");
        const data = await res.json();
        setJob(data);
      } catch {
        setJob(false);
      }
    })();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    try {
      const res = await fetch(`/api/jobs/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      toast.success("Job deleted successfully");
      nav("/jobs");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete job");
    }
  };

  if (job === null) return <Spinner />;
  if (job === false)
    return <div className="max-w-5xl mx-auto px-6 my-10">Job not found.</div>;

  return (
    <div className="max-w-5xl mx-auto px-6 my-10">
      <button
        onClick={() => nav("/jobs")}
        className="flex items-center gap-2 text-sm px-3 py-2 border rounded hover:bg-gray-50"
      >
        ← Go Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
        <div className="md:col-span-2 bg-white rounded-lg shadow p-6">
          <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
          <p className="uppercase text-gray-500">{job.type}</p>
          <div className="flex items-center text-orange-600 mt-2 mb-4">
            <FaMapMarkerAlt className="mr-1" /> {job.location}
          </div>
          <p className="text-gray-700 whitespace-pre-line">{job.description}</p>
          <p className="font-semibold text-indigo-600 mt-4">{job.salary}</p>

          <div className="flex gap-2 mt-6">
            <Link
              to={`/edit-job/${job.id}`}
              className="px-4 py-2 rounded border hover:bg-gray-50"
            >
              Edit Job
            </Link>
            <button
              onClick={handleDelete}
              className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
            >
              Delete Job
            </button>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-2">Company Info</h3>
          <p className="mb-2">{job.company?.name || job.company || "—"}</p>
          {job.companyDescription && (
            <p className="text-gray-600 mb-2">{job.companyDescription}</p>
          )}
          {job.contactEmail && (
            <p className="text-sm text-gray-600">📧 {job.contactEmail}</p>
          )}
          {job.contactPhone && (
            <p className="text-sm text-gray-600">📞 {job.contactPhone}</p>
          )}
        </div>
      </div>
    </div>
  );
}

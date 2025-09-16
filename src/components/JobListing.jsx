import { useState } from "react";
import { Link } from "react-router-dom";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function JobListing({ job }) {
  const [expanded, setExpanded] = useState(false);

  const shortDesc =
    job.description?.length > 90
      ? job.description.slice(0, 90) + "..."
      : job.description;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <p className="text-sm uppercase font-semibold text-gray-500">
        {job.type}
      </p>
      <h3 className="text-xl font-bold mb-2">{job.title}</h3>
      <div className="flex items-center text-orange-600 mb-2">
        <FaMapMarkerAlt className="mr-1" /> {job.location}
      </div>

      <p className="text-gray-600 mb-3">
        {expanded ? job.description : shortDesc}
        {job.description?.length > 90 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="ml-2 text-sm text-gray-400 hover:text-gray-600"
          >
            {expanded ? "Less" : "More"}
          </button>
        )}
      </p>

      <div className="flex justify-between items-center">
        <span className="text-indigo-600 font-semibold">{job.salary}</span>
        <Link
          to={`/jobs/${job.id}`}
          className="text-indigo-500 hover:text-indigo-600 font-medium"
        >
          View
        </Link>
      </div>
    </div>
  );
}

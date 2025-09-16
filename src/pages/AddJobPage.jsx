import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";

export default function AddJobPage() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    title: "",
    type: "Full-Time",
    location: "",
    description: "",
    salary: "",
    company: "",
    companyDescription: "",
    contactEmail: "",
    contactPhone: "",
  });

  function onChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function onSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed to add job");
      toast.success("Job added successfully");
      nav("/jobs");
    } catch (err) {
      console.error(err);
      toast.error("Failed to add job");
    }
  }

  const input =
    "w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-4";

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow my-10">
      <h1 className="text-2xl font-bold mb-6">Add Job</h1>
      <form onSubmit={onSubmit}>
        <label className="block font-medium text-gray-700 mb-1">Title</label>
        <input name="title" className={input} value={form.title} onChange={onChange} required />

        <label className="block font-medium text-gray-700 mb-1">Type</label>
        <select name="type" className={input} value={form.type} onChange={onChange}>
          <option>Full-Time</option>
          <option>Part-Time</option>
          <option>Contract</option>
          <option>Remote</option>
          <option>Hybrid</option>
          <option>Intern</option>
        </select>

        <label className="block font-medium text-gray-700 mb-1">Location</label>
        <input name="location" className={input} value={form.location} onChange={onChange} required />

        <label className="block font-medium text-gray-700 mb-1">Description</label>
        <textarea rows="5" name="description" className={input} value={form.description} onChange={onChange} />

        <label className="block font-medium text-gray-700 mb-1">Salary</label>
        <input name="salary" className={input} value={form.salary} onChange={onChange} />

        <label className="block font-medium text-gray-700 mb-1">Company Name</label>
        <input name="company" className={input} value={form.company} onChange={onChange} />

        <label className="block font-medium text-gray-700 mb-1">Company Description</label>
        <textarea rows="3" name="companyDescription" className={input} value={form.companyDescription} onChange={onChange} />

        <label className="block font-medium text-gray-700 mb-1">Contact Email</label>
        <input name="contactEmail" type="email" className={input} value={form.contactEmail} onChange={onChange} />

        <label className="block font-medium text-gray-700 mb-1">Contact Phone</label>
        <input name="contactPhone" className={input} value={form.contactPhone} onChange={onChange} />

        <button className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700">
          Submit
        </button>
      </form>
    </div>
  );
}

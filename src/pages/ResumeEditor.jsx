import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/api";

export default function ResumeEditor() {
  const { id } = useParams(); // For edit mode
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [resume, setResume] = useState({
    personal: { fullName: "", email: "", phone: "" },
    education: [{ degree: "", institute: "", year: "" }],
    experience: [{ role: "", company: "", duration: "" }],
    skills: [],
  });
  const [skillsInput, setSkillsInput] = useState("");

  // Fetch existing resume if editing
  useEffect(() => {
    if (id) {
      API.get(`/resume/${id}`)
        .then((res) => setResume(res.data))
        .catch((err) => console.error(err));
    }
  }, [id]);

  const handleChange = (section, index, field, value) => {
    if (section === "personal") {
      setResume((prev) => ({ ...prev, personal: { ...prev.personal, [field]: value } }));
    } else {
      const updatedSection = [...resume[section]];
      updatedSection[index][field] = value;
      setResume((prev) => ({ ...prev, [section]: updatedSection }));
    }
  };

  const handleAddField = (section) => {
    if (section === "education") setResume((prev) => ({ ...prev, education: [...prev.education, { degree: "", institute: "", year: "" }] }));
    if (section === "experience") setResume((prev) => ({ ...prev, experience: [...prev.experience, { role: "", company: "", duration: "" }] }));
  };

  const handleSkillsAdd = () => {
    if (skillsInput.trim() && !resume.skills.includes(skillsInput.trim())) {
      setResume((prev) => ({ ...prev, skills: [...prev.skills, skillsInput.trim()] }));
      setSkillsInput("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) await API.put(`/resume/${id}`, resume);
      else await API.post("/resume", resume);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Error saving resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-3xl">
        <h2 className="text-2xl font-bold mb-6">{id ? "Edit Resume" : "Create Resume"}</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Details */}
          <div>
            <h3 className="font-semibold mb-2">Personal Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                value={resume.personal.fullName}
                onChange={(e) => handleChange("personal", null, "fullName", e.target.value)}
                className="border px-3 py-2 rounded w-full"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={resume.personal.email}
                onChange={(e) => handleChange("personal", null, "email", e.target.value)}
                className="border px-3 py-2 rounded w-full"
                required
              />
              <input
                type="text"
                placeholder="Phone"
                value={resume.personal.phone}
                onChange={(e) => handleChange("personal", null, "phone", e.target.value)}
                className="border px-3 py-2 rounded w-full"
              />
            </div>
          </div>

          {/* Education Section */}
          <div>
            <h3 className="font-semibold mb-2">Education</h3>
            {resume.education.map((edu, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
                <input
                  type="text"
                  placeholder="Degree"
                  value={edu.degree}
                  onChange={(e) => handleChange("education", index, "degree", e.target.value)}
                  className="border px-3 py-2 rounded w-full"
                  required
                />
                <input
                  type="text"
                  placeholder="Institute"
                  value={edu.institute}
                  onChange={(e) => handleChange("education", index, "institute", e.target.value)}
                  className="border px-3 py-2 rounded w-full"
                  required
                />
                <input
                  type="text"
                  placeholder="Year"
                  value={edu.year}
                  onChange={(e) => handleChange("education", index, "year", e.target.value)}
                  className="border px-3 py-2 rounded w-full"
                />
              </div>
            ))}
            <button
              type="button"
              onClick={() => handleAddField("education")}
              className="text-blue-600 hover:underline mt-2"
            >
              + Add Education
            </button>
          </div>

          {/* Experience Section */}
          <div>
            <h3 className="font-semibold mb-2">Experience</h3>
            {resume.experience.map((exp, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
                <input
                  type="text"
                  placeholder="Role"
                  value={exp.role}
                  onChange={(e) => handleChange("experience", index, "role", e.target.value)}
                  className="border px-3 py-2 rounded w-full"
                />
                <input
                  type="text"
                  placeholder="Company"
                  value={exp.company}
                  onChange={(e) => handleChange("experience", index, "company", e.target.value)}
                  className="border px-3 py-2 rounded w-full"
                />
                <input
                  type="text"
                  placeholder="Duration"
                  value={exp.duration}
                  onChange={(e) => handleChange("experience", index, "duration", e.target.value)}
                  className="border px-3 py-2 rounded w-full"
                />
              </div>
            ))}
            <button
              type="button"
              onClick={() => handleAddField("experience")}
              className="text-blue-600 hover:underline mt-2"
            >
              + Add Experience
            </button>
          </div>

          {/* Skills */}
          <div>
            <h3 className="font-semibold mb-2">Skills</h3>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                placeholder="Add skill"
                value={skillsInput}
                onChange={(e) => setSkillsInput(e.target.value)}
                className="border px-3 py-2 rounded w-full"
              />
              <button type="button" onClick={handleSkillsAdd} className="bg-blue-600 text-white px-4 py-2 rounded">
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {resume.skills.map((skill, idx) => (
                <span key={idx} className="bg-gray-200 px-3 py-1 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition-colors"
            disabled={loading}
          >
            {loading ? "Saving..." : id ? "Update Resume" : "Create Resume"}
          </button>
        </form>
      </div>
    </div>
  );
}

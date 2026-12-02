import { useEffect, useState } from "react";
import { BriefcaseBusiness, Plus, Search, Pencil, Trash2, ExternalLink, X, LoaderCircle } from "lucide-react";
import api from "../services/api";
import "../styles/Jobs.css";

const emptyJob = {
    companyName: "",
    jobTitle: "",
    location: "",
    jobType: "FULL_TIME",
    experienceRequired: "",
    requiredSkills: "",
    officialLink: "",
    applicationDeadline: "",
    followUpDate: "",
    notes: ""
};

function Jobs() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(emptyJob);
    const [saving, setSaving] = useState(false);

    const fetchJobs = async () => {
        try {
            setLoading(true);
            const response = await api.get("/jobs");
            setJobs(Array.isArray(response.data) ? response.data : []);
            setError("");
        } catch (err) {
            setError("Unable to load jobs. Please try again.");
        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const openAddForm = () => {
        setEditingId(null);
        setForm(emptyJob);
        setShowForm(true);
    };

    const openEditForm = (job) => {
        setEditingId(job.id);
        setForm({
            companyName: job.companyName || "",
            jobTitle: job.jobTitle || "",
            location: job.location || "",
            jobType: job.jobType || "FULL_TIME",
            experienceRequired: job.experienceRequired || "",
            requiredSkills: job.requiredSkills || "",
            officialLink: job.officialLink || "",
            applicationDeadline: job.applicationDeadline || "",
            followUpDate: job.followUpDate || "",
            notes: job.notes || ""
        });
        setShowForm(true);
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError("");

        try {
            if (editingId) {
                await api.put(`/jobs/${editingId}`, form);
            } else {
                await api.post("/jobs", form);
            }

            setShowForm(false);
            setForm(emptyJob);
            setEditingId(null);
            await fetchJobs();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save this job. Check the required fields."
            )
        } finally {
            setSaving(false);
        }
    };


    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this job?")) {
            return;
        }

        try {
            await api.delete(`/jobs/${id}`);
            await fetchJobs();
        } catch (err) {
            setError("Unable to delete this job.");
        }
    };


    const filteredJobs = jobs.filter((job) =>
        `${job.companyName} ${job.jobTitle} ${job.location}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    const handleStatusChange = async (id, status) => {
        try {
            await api.patch(`/jobs/${id}/status`, null, {
                params: { status }
            });

            await fetchJobs();
        } catch (err) {
            setError("Unable to update application status.");
        }
    };

    return (
        <div className="jobs-page">
            <header className="jobs-header">
                <div>
                    <p className="jobs-eyebrow">YOUR JOB SEARCH</p>
                    <h1>My Applications</h1>
                    <p>Keep every opportunity organised in one place.</p>
                </div>

                <button className="add-job-button" onClick={openAddForm}>
                    <Plus size={18} /> Add job
                </button>
            </header>

            <div className="jobs-toolbar">
                <div className="jobs-search">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search company, role or location..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <span className="jobs-count">
                    {filteredJobs.length} opportunities
                </span>
            </div>

            {error && <p className="jobs-error">{error}</p>}

            {loading ? (
                <div className="jobs-loading">
                    <LoaderCircle className="spin" size={24} />
                    Loading applications...
                </div>
            ) : filteredJobs.length === 0 ? (
                <div className="jobs-empty">
                    <BriefcaseBusiness size={36} />
                    <h2>No applications found</h2>
                    <p>Add your first opportunity to start tracking your job search.</p>
                    <button className="add-job-button" onClick={openAddForm}>
                        <Plus size={18} /> Add your first job
                    </button>
                </div>
            ) : (
                <div className="jobs-list">
                    {filteredJobs.map((job) => (
                        <article className="job-card" key={job.id}>
                            <div className="job-card-top">
                                <div className="job-company-icon">
                                    <BriefcaseBusiness size={21} />
                                </div>

                                <div className="job-title-group">
                                    <h2>{job.jobTitle}</h2>
                                    <p>{job.companyName}</p>
                                </div>

                                <select
                                    className={`job-status-select ${(job.applicationStatus || "SAVED").toLowerCase()}`}
                                    value={job.applicationStatus || "SAVED"}
                                    onChange={(e) => handleStatusChange(job.id, e.target.value)}
                                    aria-label={`Application status for ${job.companyName}`}
                                >
                                    <option value="SAVED">Saved</option>
                                    <option value="APPLIED">Applied</option>
                                    <option value="ASSESSMENT">Assessment</option>
                                    <option value="INTERVIEW">Interview</option>
                                    <option value="SELECTED">Selected</option>
                                    <option value="REJECTED">Rejected</option>
                                </select>
                            </div>

                            <div className="job-details">
                                <span>{job.location || "Location not specified"}</span>
                                <span>{job.jobType || "Not specified"}</span>
                                <span>{job.experienceRequired || "Experience not specified"}</span>
                            </div>

                            <div className="job-card-bottom">
                                <span>
                                    Deadline: {job.applicationDeadline || "Not specified"}
                                </span>

                                <div className="job-actions">
                                    {job.officialLink && (
                                        <a href={job.officialLink} target="_blank" rel="noreferrer" title="Official job link">
                                            <ExternalLink size={17} />
                                        </a>
                                    )}
                                    <button onClick={() => openEditForm(job)} title="Edit job">
                                        <Pencil size={17} />
                                    </button>
                                    <button onClick={() => handleDelete(job.id)} title="Delete job">
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}


            {showForm && (
                <div className="job-modal-backdrop">
                    <div className="job-modal">
                        <div className="job-modal-header">
                            <div>
                                <p className="jobs-eyebrow">OPPORTUNITY DETAILS</p>
                                <h2>{editingId ? "Edit job" : "Add a new job"}</h2>
                            </div>
                            <button className="close-modal" onClick={() => setShowForm(false)}>
                                <X size={21} />
                            </button>
                        </div>

                        <form onSubmit={handleSave}>
                            <div className="job-form-grid">
                                <label>
                                    Company name *
                                    <input name="companyName" value={form.companyName} onChange={handleChange} required />
                                </label>

                                <label>
                                    Job title *
                                    <input name="jobTitle" value={form.jobTitle} onChange={handleChange} required />
                                </label>

                                <label>
                                    Location
                                    <input name="location" value={form.location} onChange={handleChange} />
                                </label>

                                <label>
                                    Job type
                                    <select name="jobType" value={form.jobType} onChange={handleChange}>
                                        <option value="FULL_TIME">Full time</option>
                                        <option value="PART_TIME">Part time</option>
                                        <option value="INTERNSHIP">Internship</option>
                                        <option value="CONTRACT">Contract</option>
                                    </select>
                                </label>

                                <label>
                                    Experience required
                                    <input name="experienceRequired" value={form.experienceRequired} onChange={handleChange} placeholder="e.g. Fresher / 0-1 years" />
                                </label>

                                <label>
                                    Required skills
                                    <input name="requiredSkills" value={form.requiredSkills} onChange={handleChange} placeholder="Java, SQL, Spring Boot" />
                                </label>

                                <label className="full-width">
                                    Official job link
                                    <input name="officialLink" type="url" value={form.officialLink} onChange={handleChange} placeholder="https://..." />
                                </label>

                                <label>
                                    Application deadline
                                    <input name="applicationDeadline" type="date" value={form.applicationDeadline} onChange={handleChange} />
                                </label>

                                <label>
                                    Follow-up date
                                    <input name="followUpDate" type="date" value={form.followUpDate} onChange={handleChange} />
                                </label>

                                <label className="full-width">
                                    Notes
                                    <textarea name="notes" value={form.notes} onChange={handleChange} rows="3" />
                                </label>
                            </div>

                            <div className="job-form-actions">
                                <button type="button" className="cancel-button" onClick={() => setShowForm(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="add-job-button" disabled={saving}>
                                    {saving ? "Saving..." : editingId ? "Save changes" : "Add job"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>

    );

}


export default Jobs;
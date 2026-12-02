import { useEffect, useState } from "react";
import {
    Bell,
    CalendarDays,
    Clock,
    AlertTriangle,
    RefreshCw
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "../styles/Reminders.css";

const reminderTypes = [
    {
        key: "overdueDeadlines",
        title: "Overdue deadlines",
        endpoint: "/reminders/overdue-deadlines",
        dateField: "applicationDeadline",
        icon: AlertTriangle,
        description: "Applications whose deadlines have passed."
    },
    {
        key: "upcomingDeadlines",
        title: "Upcoming deadlines",
        endpoint: "/reminders/upcoming-deadlines",
        dateField: "applicationDeadline",
        icon: CalendarDays,
        description: "Applications due within the next 7 days."
    },
    {
        key: "overdueFollowups",
        title: "Overdue follow-ups",
        endpoint: "/reminders/overdue-followups",
        dateField: "followUpDate",
        icon: AlertTriangle,
        description: "Follow-ups you planned but haven't completed."
    },
    {
        key: "upcomingFollowups",
        title: "Upcoming follow-ups",
        endpoint: "/reminders/upcoming-followups",
        dateField: "followUpDate",
        icon: Clock,
        description: "Follow-ups scheduled within the next 7 days."
    }
];

function Reminders() {
    const [reminders, setReminders] = useState({
        overdueDeadlines: [],
        upcomingDeadlines: [],
        overdueFollowups: [],
        upcomingFollowups: []
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchReminders = async () => {
        setLoading(true);
        setError("");

        const results = await Promise.allSettled(
            reminderTypes.map(type => api.get(type.endpoint))
        );

        const updatedReminders = {};
        let failedRequests = 0;

        results.forEach((result, index) => {
            const key = reminderTypes[index].key;

            if (result.status === "fulfilled") {
                updatedReminders[key] = Array.isArray(result.value.data)
                    ? result.value.data
                    : [];
            } else {
                updatedReminders[key] = [];
                failedRequests++;
            }
        });

        setReminders(updatedReminders);

        if (failedRequests === reminderTypes.length) {
            setError("Unable to load reminders. Please check your connection and try again.");
        } else if (failedRequests > 0) {
            setError("Some reminder categories could not be loaded.");
        }

        setLoading(false);
    };

    useEffect(() => {
        fetchReminders();
    }, []);

    const formatDate = (date) => {
        if (!date) return "Date not available";

        const parsedDate = new Date(`${date}T00:00:00`);

        if (Number.isNaN(parsedDate.getTime())) {
            return date;
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    };

    return (
        <div className="reminders-page">
            <header className="reminders-header">
                <div>
                    <p className="reminders-eyebrow">STAY ON TRACK</p>
                    <h1><Bell size={27} /> Reminders</h1>
                    <p className="reminders-subtitle">
                        Keep track of application deadlines and follow-ups.
                    </p>
                </div>

                <button
                    className="reminders-refresh"
                    onClick={fetchReminders}
                    disabled={loading}
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </header>

            <nav className="reminders-nav">
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/jobs">My Jobs</Link>
                <Link to="/eligibility">Eligibility</Link>
            </nav>

            {error && <div className="reminders-error">{error}</div>}

            {loading ? (
                <div className="reminders-loading">Loading your reminders...</div>
            ) : (
                <div className="reminders-grid">
                    {reminderTypes.map((type) => {
                        const Icon = type.icon;
                        const items = reminders[type.key];

                        return (
                            <section className="reminder-section" key={type.key}>
                                <div className="reminder-section-header">
                                    <div className="reminder-icon">
                                        <Icon size={20} />
                                    </div>
                                    <div>
                                        <h2>{type.title}</h2>
                                        <p>{type.description}</p>
                                    </div>
                                    <span className="reminder-count">
                                        {items.length}
                                    </span>
                                </div>

                                {items.length === 0 ? (
                                    <div className="reminder-empty">
                                        <p>No reminders here. You're all caught up!</p>
                                    </div>
                                ) : (
                                    <div className="reminder-list">
                                        {items.map((job) => (
                                            <article
                                                className="reminder-card"
                                                key={`${type.key}-${job.id}`}
                                            >
                                                <div>
                                                    <h3>{job.jobTitle || "Untitled position"}</h3>
                                                    <p>{job.companyName || "Company not specified"}</p>
                                                </div>

                                                <div className="reminder-card-details">
                                                    <span>
                                                        <CalendarDays size={14} />
                                                        {formatDate(job[type.dateField])}
                                                    </span>
                                                    <span className="reminder-status">
                                                        {job.applicationStatus || "SAVED"}
                                                    </span>
                                                </div>

                                                {job.officialLink && (
                                                    <a
                                                        href={job.officialLink}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                    >
                                                        View job
                                                    </a>
                                                )}
                                            </article>
                                        ))}
                                    </div>
                                )}
                            </section>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default Reminders;
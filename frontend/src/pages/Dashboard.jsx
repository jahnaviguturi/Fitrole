import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/Dashboard.css";
import {
    LayoutDashboard,
    BriefcaseBusiness,
    ClipboardCheck,
    Bell,
    LogOut,
    TrendingUp,
    UserRound,
    Plus
} from "lucide-react";

export default function Dashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get("/dashboard/stats");
                setStats(response.data);
            } catch (err) {
                setError("Unable to load dashboard statistics.");
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const logout = () => {
        localStorage.clear();
        window.location.href = "/";
    }

    const cards = stats ? [
        { label: "Total jobs", value: stats.totalJobs },
        { label: "Saved", value: stats.saved },
        { label: "Applied", value: stats.applied },
        { label: "Assessments", value: stats.assessments },
        { label: "Interviews", value: stats.interviews },
        { label: "Selected", value: stats.selected },
        { label: "Rejected", value: stats.rejected }
    ] : [];


    return (
        <div className="dashboard-layout">
            <aside className="sidebar">
                <div className="brand">
                    <span className="brand-icon">f.</span>
                    <span>fitrole</span>
                </div>

                <p className="sidebar-label">WORKSPACE</p>
                <nav>
                    <a href="/dashboard" className="nav-link active">
                        <LayoutDashboard size={19} />
                        <span>Dashboard</span>
                    </a>

                    <a className="nav-link" href="/jobs">
                        <BriefcaseBusiness size={19} />
                        <span>My Applications</span>
                    </a>

                    <a className="nav-link" href="/eligibility">
                        <ClipboardCheck size={19} />
                        <span>Eligibility Checker</span>
                    </a>

                    <a className="nav-link" href="/reminders">
                        <Bell size={19} />
                        <span>Reminders</span>
                    </a>
                </nav>

                <button className="logout-button" onClick={logout}>
                    <LogOut size={18} />
                    <span>Sign Out</span>
                </button>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <p className="eyebrow">
                            YOUR WORKSPACE
                        </p>
                        <h1>Dashboard</h1>
                        <p className="subtitle">
                            Keep track of your job search journey.
                        </p>
                    </div>
                    <div className="profile-avatar">
                        <UserRound size={21} />
                    </div>
                </header>

                {loading && <p>Loading your dashboard...</p>}
                {error && <p className="dashboard-error">{error}</p>}
                {stats && (
                    <>
                        <section className="welcome-panel">
                            <div>
                                <p>YOUR JOB SEARCH AT A GLANCE</p>
                                <h2>Small steps. Big opportunities.</h2>
                                <span>Every application brings you closer to next role.</span>
                            </div>
                            <div className="welcome-mark">F</div>
                        </section>

                        <section className="stats-section">
                            <div className="section-heading">
                                <h2>Application overview</h2>
                                <span>Live statistics</span>
                            </div>

                            <div className="stats-grid">
                                {cards.map((card) => (
                                    <div className="stat-card" key={card.label}>
                                        <p>{card.label}</p>
                                        <p>{card.value ?? 0}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="progress-panel">
                            <div>
                                <p className="eyebrow">
                                    APPLICATION SUCCESS RATE
                                </p>
                                <h2>{stats.successRate ?? 0}%</h2>
                                <p className="subtitle">Based on your tracked applications.</p>
                            </div>
                            <div className="progress-circle">
                                <span>{stats.successRate ?? 0}%</span>
                            </div>
                        </section>
                    </>
                )}
            </main>
        </div>
    );
}

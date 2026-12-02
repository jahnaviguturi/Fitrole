import { useState } from "react";
import { ClipboardCheck, Sparkles, CheckCircle2, XCircle } from "lucide-react";
import api from "../services/api";
import "../styles/Eligibility.css";

function Eligibility() {
    const [requiredSkills, setRequiredSkills] = useState("");
    const [userSkills, setUserSkills] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleCheck = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setResult(null);

        try {
            const response = await api.post("/eligibility/check", {
                requiredSkills: requiredSkills.split(",").map(skill => skill.trim()).filter(Boolean),
                userSkills: userSkills.split(",").map(skill => skill.trim()).filter(Boolean)
            });

            setResult(response.data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to check eligibility. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="eligibility-page">
            <header className="eligibility-header">
                <p className="eligibility-eyebrow">SKILL MATCHING</p>
                <h1>Eligibility Checker</h1>
                <p>Discover how closely your skills match a job opportunity.</p>
            </header>

            <section className="eligibility-intro">
                <div className="eligibility-intro-icon">
                    <Sparkles size={25} />
                </div>
                <div>
                    <h2>Know where you stand</h2>
                    <p>Compare job requirements with your current technical skills and identify what you need to learn.</p>
                </div>
            </section>

            <form className="eligibility-form" onSubmit={handleCheck}>
                <label>
                    <span>Skills required by the job</span>
                    <textarea
                        value={requiredSkills}
                        onChange={(e) => setRequiredSkills(e.target.value)}
                        placeholder="Example: Java, Spring Boot, SQL, React, Git"
                        rows="4"
                        required
                    />
                    <small>Enter the skills listed in the job description.</small>
                </label>

                <label>
                    <span>Your skills</span>
                    <textarea
                        value={userSkills}
                        onChange={(e) => setUserSkills(e.target.value)}
                        placeholder="Example: Java, SQL, Spring Boot, HTML, CSS"
                        rows="4"
                        required
                    />
                    <small>Enter your current skills, separated by commas.</small>
                </label>

                <button className="eligibility-button" type="submit" disabled={loading}>
                    <ClipboardCheck size={18} />
                    {loading ? "Checking..." : "Check my eligibility"}
                </button>
            </form>

            {error && <p className="eligibility-error">{error}</p>}

            {result && (
                <section className="eligibility-result">
                    <div className="result-heading">
                        <div>
                            <p className="eligibility-eyebrow">YOUR MATCH REPORT</p>
                            <h2>Skill compatibility</h2>
                        </div>
                        <div className="match-score">
                            <strong>{result.matchPercentage}%</strong>
                            <span>Match</span>
                        </div>
                    </div>

                    <div className="match-track">
                        <div
                            className="match-fill"
                            style={{ width: `${Math.max(0, Math.min(100, result.matchPercentage))}%` }}
                        />
                    </div>

                    <div className="result-summary">
                        <div>
                            <strong>{result.matchedSkills}</strong>
                            <span>Matched skills</span>
                        </div>
                        <div>
                            <strong>{result.totalRequiredSkills}</strong>
                            <span>Required skills</span>
                        </div>
                    </div>

                    <div className="skill-result-grid">
                        <div className="skill-result-card">
                            <h3><CheckCircle2 size={18} /> Skills you have</h3>
                            {result.matchedSkillNames?.length > 0 ? (
                                result.matchedSkillNames.map((skill, index) => (
                                    <span className="skill-chip matched" key={index}>{skill}</span>
                                ))
                            ) : (
                                <p>No matching skills found.</p>
                            )}
                        </div>

                        <div className="skill-result-card">
                            <h3><XCircle size={18} /> Skills to improve</h3>
                            {result.missingSkills?.length > 0 ? (
                                result.missingSkills.map((skill, index) => (
                                    <span className="skill-chip missing" key={index}>{skill}</span>
                                ))
                            ) : (
                                <p>You have all the listed skills!</p>
                            )}
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}

export default Eligibility;

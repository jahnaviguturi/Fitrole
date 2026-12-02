import { useState } from "react";
import "../styles/Login.css";
import { Link } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            await loginUser(email, password);

            window.location.href = "/dashboard";
        } catch (err) {
            setError(
                err.response?.data?.message || "Invalid email or password. Please try again."
            );
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <main className="auth-page">

            <section className="auth-brand">
                <div className="brand-logo">
                    <span className="brand-symbol">f.</span>
                    <span>fitrole<span className="brand-dot">.</span></span>
                </div>

                <div className="brand-content">
                    <span className="eyebrow">YOUR CAREER WORKSPACE</span>

                    <h1>Find your fit. <span>Track your future.</span></h1>

                    <p>Every opportunity matters. Keep your applications organized, understand your progress and move forward with confidence.</p>

                    <div className="brand-features">
                        <div>
                            <span className="feature-check">&#10003;</span> Track every application
                        </div>
                        <div>
                            <span className="feature-check">&#10003;</span> Check your skill match
                        </div>
                        <div>
                            <span className="feature-check">&#10003;</span> Never miss a deadline
                        </div>
                    </div>
                </div>

                <div className="brand-footer">
                    A clearer path to your next opportunity.
                </div>
            </section>

            <section className="auth-form-section">
                <div className="auth-top">
                    <span>WELCOME BACK</span>
                    <span className="secure-label">Secure workspace</span>
                </div>

                <div className="login-content">
                    <div className="mobile-logo">
                        <span className="brand-symbol">f.</span>
                        fitrole<span className="brand-dot">.</span>
                    </div>

                    <div className="login-heading">
                        <h2>Good to see you again.</h2>
                        <p>Sign in to pick up where you left off.</p>
                    </div>

                    <form onSubmit={handleLogin}>
                        <div className="form-group">
                            <label htmlFor="email">Email address</label>
                            <input type="email" id="emial" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                        </div>

                        <div className="form-group">
                            <div className="password-label">
                                <label htmlFor="password">Password</label>
                            </div>

                            <div className="password-wrapper">
                                <input type={showPassword ? "text" : "password"} id="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />

                                <button type="button" className="show-password" onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Hide" : "Show"}</button>
                            </div>
                        </div>

                        {error && (
                            <p className="login-error">{error}</p>
                        )}

                        <button type="submit" className="login-button" disabled={loading}>
                            {loading ? "Signing in..." : "Sign in"}
                        </button>
                    </form>

                    <p className="login-register-link">
                        Don't have an account? <Link to="/register">Create account</Link>
                    </p>

                    <div className="login-note">
                        Your career journey, all in one place.
                    </div>
                </div>

                <div className="auth-bottom">
                    <span>&copy; 2026 Fitrole</span>
                    <span>Job Eligibility & Application Tracking</span>
                </div>
            </section>

        </main>
    );

}

export default Login;

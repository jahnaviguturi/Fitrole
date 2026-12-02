import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserRound, Mail, Lock, UserPlus, BriefcaseBusiness } from "lucide-react";
import { registerUser } from "../services/registerService";
import "../styles/Register.css";

function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        fullName: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (form.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        setLoading(true);

        try {
            const result = await registerUser(
                form.fullName.trim(),
                form.email.trim(),
                form.password
            );

            setSuccess(result.message || "Account created successfully!");

            setTimeout(() => {
                navigate("/");
            }, 1200);

        } catch (err) {
            const message = err.response?.data?.message;

            setError(
                message ||
                "Registration failed. Please check your details and try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">

            <section className="register-brand">
                <div className="register-logo">
                    <BriefcaseBusiness size={25} />
                    <span>Fitrole</span>
                </div>

                <div className="register-brand-content">
                    <p className="register-eyebrow">YOUR CAREER JOURNEY STARTS HERE</p>
                    <h1>Make your next career move count.</h1>
                    <p>
                        Organize applications, track deadlines and discover
                        opportunities that match your skills.
                    </p>
                </div>

                <p className="register-footer">A smarter way to manage your job search.</p>
            </section>

            <section className="register-form-section">
                <div className="register-form-container">

                    <div className="register-heading">
                        <p className="register-welcome">GET STARTED</p>
                        <h2>Create your account</h2>
                        <p>Enter your details to start using Fitrole.</p>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <label>Full name</label>
                        <div className="register-input">
                            <UserRound size={18} />
                            <input
                                type="text"
                                name="fullName"
                                placeholder="Enter your full name"
                                value={form.fullName}
                                onChange={handleChange}
                                maxLength={100}
                                required
                            />
                        </div>

                        <label>Email address</label>
                        <div className="register-input">
                            <Mail size={18} />
                            <input
                                type="email"
                                name="email"
                                placeholder="you@example.com"
                                value={form.email}
                                onChange={handleChange}
                                maxLength={254}
                                required
                            />
                        </div>

                        <label>Password</label>
                        <div className="register-input">
                            <Lock size={18} />
                            <input
                                type="password"
                                name="password"
                                placeholder="At least 8 characters"
                                value={form.password}
                                onChange={handleChange}
                                minLength={8}
                                maxLength={72}
                                required
                            />
                        </div>

                        {error && (
                            <div className="register-error">{error}</div>
                        )}

                        {success && (
                            <div className="register-success">{success}</div>
                        )}

                        <button
                            type="submit"
                            className="register-submit"
                            disabled={loading}
                        >
                            {loading ? "Creating account..." : "Create account"}
                            <UserPlus size={18} />
                        </button>

                    </form>

                    <p className="register-login">
                        Already have an account? <Link to="/">Sign in</Link>
                    </p>

                </div>
            </section>
        </div>
    );
}

export default Register;
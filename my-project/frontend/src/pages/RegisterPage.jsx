import React from "react";
import { Link } from "react-router-dom";
import AuthShell from "../components/auth/AuthShell";
import { useRegisterForm } from "../hooks/useRegisterForm";
import "../styles/pages/AuthPages.css";

export default function RegisterPage() {
    const {
        name,
        setName,
        password,
        setPassword,
        password2,
        setPassword2,
        error,
        loading,
        handleSubmit,
    } = useRegisterForm();

    return (
        <AuthShell
            title="Math Mastery"
            subtitle="Skapa ett konto för att komma igång"
            cardTitle="Registrera dig"
        >
            <form onSubmit={handleSubmit} className="auth-form">
                {error && <div className="auth-error">{error}</div>}

                <label className="auth-label">
                    Användernamn
                    <input
                        className="auth-input"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Honza"
                        autoComplete="username"
                        required
                        disabled={loading}
                    />
                </label>

                <label className="auth-label">
                    Lösenord
                    <input
                        className="auth-input"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        autoComplete="new-password"
                        required
                        disabled={loading}
                    />
                </label>

                <label className="auth-label">
                    Bekräfta lösenord
                    <input
                        className="auth-input"
                        type="password"
                        value={password2}
                        onChange={(e) => setPassword2(e.target.value)}
                        placeholder="••••••••"
                        autoComplete="new-password"
                        required
                        disabled={loading}
                    />
                </label>

                <button
                    className="auth-btn primary"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Skapar konto..." : "Skapa konto"}
                </button>

                <div className="auth-footer">
                    <span>Har du redan ett konto?</span>{" "}
                    <Link className="auth-link" to="/">
                        Logga in
                    </Link>
                </div>
            </form>
        </AuthShell>
    );
}
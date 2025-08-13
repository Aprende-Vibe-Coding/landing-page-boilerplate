"use client";

import { FormEvent, useEffect, useState } from "react";

export default function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [startedAt, setStartedAt] = useState<number>(Date.now());

  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Basic validation
    if (!name.trim() || !email.trim()) {
      setStatus("error");
      setMessage("Por favor escribe tu nombre y email.");
      return;
    }
    const emailOk = /.+@.+\..+/.test(email);
    if (!emailOk) {
      setStatus("error");
      setMessage("Email inválido.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const formData = new FormData(event.currentTarget);
      const honeypot = String(formData.get('website') || '');
      const startTs = Number(formData.get('startedAt') || startedAt);

      const res = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), honeypot, startedAt: startTs })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || 'No se pudo guardar.');
      }
      setStatus("success");
      setMessage("✅ ¡Listo! Te avisaré cuando esté listo.");
      setName("");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Error desconocido");
    }
  }

  return (
    <section className="signup-section">
      <div className="signup-container">
        <div className="signup-wrapper">
          {/* Top ribbon */}
          <div className="signup-ribbon">
            <div className="signup-ribbon-top">
              <span>Anotate aca 👇</span>
            </div>
          </div>

          {/* Card */}
          <div className="signup-card">
            <form onSubmit={handleSubmit} className="signup-form">
              {/* Honeypot field */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="signup-honeypot"
                defaultValue=""
              />
              <input type="hidden" name="startedAt" value={String(startedAt)} />
              
              <div className="signup-field">
                <label htmlFor="name" className="signup-label">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="signup-input"
                />
              </div>

              <div className="signup-field">
                <label htmlFor="email" className="signup-label">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="signup-input"
                />
              </div>

              <div className="signup-button-wrapper">
                <button
                  type="submit"
                  className="signup-button"
                  style={{ opacity: status === 'loading' ? 0.7 : 1 }}
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? 'Guardando…' : 'Únete a la lista de espera'}
                </button>
              </div>
              
              {message && (
                <div className={`signup-message ${status === 'error' ? 'signup-message-error' : 'signup-message-success'}`}>
                  {message}
                </div>
              )}
            </form>
          </div>

          {/* Bottom ribbon */}
          <div className="signup-ribbon">
            <div className="signup-ribbon-bottom">
              <span>Entérate cuando este listo 🚀</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



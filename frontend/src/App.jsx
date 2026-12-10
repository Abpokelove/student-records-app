import React, { useState } from "react";
import { ArrowRight, BookOpen, CheckCircle2, GraduationCap } from "lucide-react";

const initialForm = {
  name: "",
  age: "",
  mark1: "",
  mark2: "",
  mark3: "",
  days_present: "",
  address: ""
};

const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const marks = [form.mark1, form.mark2, form.mark3].map(Number);
  const total = marks.reduce((sum, mark) => sum + (Number.isFinite(mark) ? mark : 0), 0);
  const average = total / 3;

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setStatus({ type: "", message: "" });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(`${apiUrl}/students`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          age: Number(form.age),
          mark1: Number(form.mark1),
          mark2: Number(form.mark2),
          mark3: Number(form.mark3),
          days_present: Number(form.days_present)
        })
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save student.");
      }

      setStatus({ type: "success", message: data.message });
      setForm(initialForm);
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Unable to connect to the student API."
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Student Records home">
          <span className="brand-mark"><GraduationCap size={21} /></span>
          <span>Campus<span className="brand-light">book</span></span>
        </a>
        <span className="topbar-label"><span className="status-dot" /> Student administration</span>
      </header>

      <section className="layout">
        <div className="intro">
          <div className="eyebrow"><BookOpen size={15} /> STUDENT RECORDS</div>
          <h1>Every student&apos;s<br /><span>progress, in one place.</span></h1>
          <p className="intro-copy">
            Add a student record with marks and attendance. Totals and grade averages are calculated for you.
          </p>
          <div className="mini-stat">
            <span className="stat-icon"><CheckCircle2 size={18} /></span>
            <span><strong>Simple, secure entry</strong><small>Student details are saved to your records.</small></span>
          </div>
          <div className="decorative-orbit orbit-one" />
          <div className="decorative-orbit orbit-two" />
        </div>

        <section className="form-card" aria-labelledby="form-title">
          <div className="card-heading">
            <div>
              <p className="section-kicker">NEW RECORD</p>
              <h2 id="form-title">Student information</h2>
            </div>
            <span className="card-icon"><GraduationCap size={20} /></span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">Full name</label>
              <input id="name" name="name" type="text" placeholder="e.g. Alex Morgan" maxLength="100" value={form.name} onChange={handleChange} required />
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="age">Age</label>
                <input id="age" name="age" type="number" placeholder="20" min="1" step="1" value={form.age} onChange={handleChange} required />
              </div>
              <div className="field">
                <label htmlFor="days_present">Days present</label>
                <input id="days_present" name="days_present" type="number" placeholder="42" min="0" step="1" value={form.days_present} onChange={handleChange} required />
              </div>
            </div>

            <div className="field">
              <div className="label-line">
                <label>Assessment marks</label>
                <span>Out of 100 each</span>
              </div>
              <div className="field-row marks-row">
                {[1, 2, 3].map((number) => (
                  <div className="field" key={number}>
                    <label className="visually-hidden" htmlFor={`mark${number}`}>Assessment {number} mark</label>
                    <input id={`mark${number}`} name={`mark${number}`} type="number" placeholder={`Mark ${number}`} min="0" max="100" step="1" value={form[`mark${number}`]} onChange={handleChange} required />
                  </div>
                ))}
              </div>
              <div className="grade-preview" aria-live="polite">
                <span>Calculated average</span>
                <strong>{average.toFixed(2)}<small> / 100</small></strong>
              </div>
            </div>

            <div className="field">
              <label htmlFor="address">Address <span className="optional">(optional)</span></label>
              <input id="address" name="address" type="text" placeholder="Street, city" maxLength="255" value={form.address} onChange={handleChange} />
            </div>

            {status.message && (
              <p className={`feedback ${status.type}`} role={status.type === "error" ? "alert" : "status"}>
                {status.type === "success" && <CheckCircle2 size={17} />}
                {status.message}
              </p>
            )}

            <button className="submit-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving record..." : "Save student record"}
              {!isSubmitting && <ArrowRight size={17} />}
            </button>
            <p className="form-note">Your record will be saved to the student database.</p>
          </form>
        </section>
      </section>
      <footer className="footer">Campusbook <span>·</span> Student records made clear.</footer>
    </main>
  );
}

export default App;

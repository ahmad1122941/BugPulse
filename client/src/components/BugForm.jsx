import { useState } from "react";

export default function BugForm({
  initialValues = {
    title: "",
    description: "",
    severity: "medium",
    status: "open",
    assignee: "",
    sprint: 1
  },
  onSubmit,
  submitLabel = "Save Bug",
  serverErrors = {},
  generalError = "",
  isSubmitting = false
}) {
  const [form, setForm] = useState({
    title: initialValues.title ?? "",
    description: initialValues.description ?? "",
    severity: initialValues.severity ?? "medium",
    status: initialValues.status ?? "open",
    assignee: initialValues.assignee ?? "",
    sprint: initialValues.sprint ?? 1
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({
      ...form,
      sprint: Number(form.sprint)
    });
  }

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      {generalError && <div className="form-banner-error">{generalError}</div>}

      <div className="form-group">
        <label htmlFor="title">Title *</label>
        <input
          id="title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g., Checkout button freezes on Safari"
        />
        {serverErrors.title && <span className="field-error">{serverErrors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows="4"
          value={form.description}
          onChange={handleChange}
          placeholder="Steps to reproduce, expected vs actual behavior..."
        />
        {serverErrors.description && <span className="field-error">{serverErrors.description}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="severity">Severity *</label>
          <select id="severity" name="severity" value={form.severity} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
          {serverErrors.severity && <span className="field-error">{serverErrors.severity}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="status">Status *</label>
          <select id="status" name="status" value={form.status} onChange={handleChange}>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
          {serverErrors.status && <span className="field-error">{serverErrors.status}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="assignee">Assignee</label>
          <input
            id="assignee"
            name="assignee"
            type="text"
            value={form.assignee}
            onChange={handleChange}
            placeholder="e.g., Ayesha Khan"
          />
          {serverErrors.assignee && <span className="field-error">{serverErrors.assignee}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="sprint">Sprint (1–52) *</label>
          <input
            id="sprint"
            name="sprint"
            type="number"
            min="1"
            max="52"
            value={form.sprint}
            onChange={handleChange}
          />
          {serverErrors.sprint && <span className="field-error">{serverErrors.sprint}</span>}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}

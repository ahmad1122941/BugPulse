import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { bugsApi } from "../services/api.js";
import BugForm from "../components/BugForm.jsx";

export default function NewBugPage() {
  const navigate = useNavigate();
  const [serverErrors, setServerErrors] = useState({});
  const [generalError, setGeneralError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleCreate(payload) {
    setIsSubmitting(true);
    setServerErrors({});
    setGeneralError("");

    try {
      const created = await bugsApi.create(payload);
      navigate(`/bugs/${created.id}`);
    } catch (err) {
      if (err.errors && Object.keys(err.errors).length > 0) {
        setServerErrors(err.errors);
      } else {
        setGeneralError(err.message || "Failed to create bug.");
      }
      setIsSubmitting(false);
    }
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <Link to="/bugs" className="back-link">
            &larr; Back to Bugs
          </Link>
          <h1>Report a New Bug</h1>
        </div>
      </div>

      <BugForm
        onSubmit={handleCreate}
        submitLabel="Submit Bug Report"
        serverErrors={serverErrors}
        generalError={generalError}
        isSubmitting={isSubmitting}
      />
    </section>
  );
}

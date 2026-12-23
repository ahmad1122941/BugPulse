import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { bugsApi } from "../services/api.js";
import { useFetch } from "../hooks/useFetch.js";
import Loading from "../components/Loading.jsx";
import ErrorBox from "../components/ErrorBox.jsx";
import BugForm from "../components/BugForm.jsx";

export default function EditBugPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [serverErrors, setServerErrors] = useState({});
  const [generalError, setGeneralError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: bug, loading, error, retry } = useFetch((signal) => bugsApi.get(id, signal), [id]);

  async function handleUpdate(payload) {
    setIsSubmitting(true);
    setServerErrors({});
    setGeneralError("");

    try {
      await bugsApi.update(id, payload);
      navigate(`/bugs/${id}`);
    } catch (err) {
      if (err.errors && Object.keys(err.errors).length > 0) {
        setServerErrors(err.errors);
      } else {
        setGeneralError(err.message || "Failed to update bug.");
      }
      setIsSubmitting(false);
    }
  }

  if (loading) return <Loading message="Loading bug for editing..." />;

  if (error) {
    if (error.status === 404) {
      return (
        <div className="state-box">
          <h2>Bug not found</h2>
          <p>Cannot edit bug #{id} because it does not exist.</p>
          <Link to="/bugs" className="btn btn-primary">
            Back to Bugs List
          </Link>
        </div>
      );
    }
    return <ErrorBox message={error.message} onRetry={retry} />;
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <Link to={`/bugs/${id}`} className="back-link">
            &larr; Back to Bug Details
          </Link>
          <h1>Edit Bug #{id}</h1>
        </div>
      </div>

      <BugForm
        initialValues={bug}
        onSubmit={handleUpdate}
        submitLabel="Save Changes"
        serverErrors={serverErrors}
        generalError={generalError}
        isSubmitting={isSubmitting}
      />
    </section>
  );
}

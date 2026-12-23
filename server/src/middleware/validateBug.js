export const ALLOWED_SEVERITIES = ["low", "medium", "high", "critical"];
export const ALLOWED_STATUSES = ["open", "in-progress", "resolved"];

export function validateBugPayload(body, isPartial = false) {
  const errors = {};

  if (!isPartial || body.title !== undefined) {
    if (typeof body.title !== "string" || body.title.trim().length < 5 || body.title.trim().length > 100) {
      errors.title = "Title must be between 5 and 100 characters.";
    }
  }

  if (!isPartial || body.severity !== undefined) {
    if (!ALLOWED_SEVERITIES.includes(body.severity)) {
      errors.severity = `Severity must be one of: ${ALLOWED_SEVERITIES.join(", ")}.`;
    }
  }

  if (!isPartial || body.status !== undefined) {
    if (!ALLOWED_STATUSES.includes(body.status)) {
      errors.status = `Status must be one of: ${ALLOWED_STATUSES.join(", ")}.`;
    }
  }

  if (!isPartial || body.sprint !== undefined) {
    const sprintNum = Number(body.sprint);
    if (!Number.isInteger(sprintNum) || sprintNum < 1 || sprintNum > 52) {
      errors.sprint = "Sprint must be a whole number between 1 and 52.";
    }
  }

  if (body.description !== undefined && typeof body.description !== "string") {
    errors.description = "Description must be text.";
  }

  if (body.assignee !== undefined && typeof body.assignee !== "string") {
    errors.assignee = "Assignee must be text.";
  }

  return errors;
}

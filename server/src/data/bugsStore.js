let nextId = 5;

const initialBugs = [
  {
    id: 1,
    title: "Login button unresponsive on Safari mobile",
    description: "Tapping Sign In on iOS 17 Safari does not trigger form submission.",
    severity: "critical",
    status: "open",
    assignee: "Ayesha Khan",
    sprint: 1,
    createdAt: "2026-12-18T09:30:00.000Z"
  },
  {
    id: 2,
    title: "Dashboard chart overflows on 13-inch screens",
    description: "Horizontal scrollbar appears when viewport width is below 1280px.",
    severity: "medium",
    status: "in-progress",
    assignee: "Bilal Ahmed",
    sprint: 1,
    createdAt: "2026-12-19T11:15:00.000Z"
  },
  {
    id: 3,
    title: "Typo in password reset email subject",
    description: "Subject says 'Passowrd Reset' instead of 'Password Reset'.",
    severity: "low",
    status: "resolved",
    assignee: "Zainab Tariq",
    sprint: 1,
    createdAt: "2026-12-20T14:00:00.000Z"
  },
  {
    id: 4,
    title: "API rate limiter blocks valid webhook retries",
    description: "Stripe webhook retries receive 429 Too Many Requests within 10 seconds.",
    severity: "high",
    status: "open",
    assignee: "Usman Raza",
    sprint: 2,
    createdAt: "2026-12-21T16:45:00.000Z"
  }
];

let bugs = structuredClone(initialBugs);

export function getAllBugs() {
  return bugs;
}

export function getBugById(id) {
  return bugs.find((b) => b.id === id);
}

export function createBug(data) {
  const newBug = {
    id: nextId++,
    title: data.title.trim(),
    description: (data.description || "").trim(),
    severity: data.severity,
    status: data.status,
    assignee: (data.assignee || "Unassigned").trim(),
    sprint: Number(data.sprint),
    createdAt: new Date().toISOString()
  };
  bugs.push(newBug);
  return newBug;
}

export function updateBug(id, data) {
  const index = bugs.findIndex((b) => b.id === id);
  if (index === -1) return null;

  bugs[index] = {
    ...bugs[index],
    title: data.title.trim(),
    description: (data.description || "").trim(),
    severity: data.severity,
    status: data.status,
    assignee: (data.assignee || "Unassigned").trim(),
    sprint: Number(data.sprint)
  };
  return bugs[index];
}

export function patchBug(id, data) {
  const index = bugs.findIndex((b) => b.id === id);
  if (index === -1) return null;

  const current = bugs[index];
  bugs[index] = {
    ...current,
    ...(data.title !== undefined && { title: data.title.trim() }),
    ...(data.description !== undefined && { description: data.description.trim() }),
    ...(data.severity !== undefined && { severity: data.severity }),
    ...(data.status !== undefined && { status: data.status }),
    ...(data.assignee !== undefined && { assignee: data.assignee.trim() }),
    ...(data.sprint !== undefined && { sprint: Number(data.sprint) })
  };
  return bugs[index];
}

export function deleteBug(id) {
  const index = bugs.findIndex((b) => b.id === id);
  if (index === -1) return false;
  bugs.splice(index, 1);
  return true;
}

export function resetStore() {
  bugs = structuredClone(initialBugs);
  nextId = 5;
}

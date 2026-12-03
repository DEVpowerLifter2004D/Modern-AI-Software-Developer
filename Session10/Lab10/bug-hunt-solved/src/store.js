// In-memory task store with seed data
export const tasks = [];

let nextId = 1;

export function createTask({ title, ownerId, tags = [] }) {
  // Bug 5: the original used a module-level DEFAULT_TASK with a shared `tags`
  // array, so every task shared one array and Object.assign mutated the default.
  const task = {
    id: nextId++,
    title,
    ownerId,
    done: false,
    tags: [...tags],
  };
  tasks.push(task);
  return task;
}

export function reset() {
  tasks.length = 0;
  nextId = 1;
  const seed = [
    ["Write PRD draft", 1], ["Set up repo", 1], ["Design login page", 2],
    ["Buy snacks for meeting", 2], ["Review PR #3", 1], ["Deploy to Render", 3],
    ["write test plan", 3],
  ];
  for (const [title, ownerId] of seed) createTask({ title, ownerId });
}
reset();

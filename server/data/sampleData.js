// Sample student profile for the StudyAI application.
const student = {
  id: 1,
  name: "Riteesh",
  // Replace this example address with your actual email before submission.
  email: "riteesh@example.com",
  enrolledSubjects: [
    "Data Structures",
    "Database Management Systems",
    "Computer Networks"
  ],
  createdAt: new Date("2026-12-03T09:00:00.000Z")
};

// Sample tasks cover different subjects, statuses, priorities, and due dates.
const tasks = [
  {
    id: 101,
    title: "Solve linked list problems",
    subject: "Data Structures",
    status: "pending",
    priority: "high",
    dueDate: new Date("2026-12-08T23:59:59.000Z")
  },
  {
    id: 102,
    title: "Revise database normalization",
    subject: "Database Management Systems",
    status: "in-progress",
    priority: "medium",
    dueDate: new Date("2026-12-01T23:59:59.000Z")
  },
  {
    id: 103,
    title: "Complete OSI model notes",
    subject: "Computer Networks",
    status: "completed",
    priority: "low",
    dueDate: new Date("2026-11-28T23:59:59.000Z")
  },
  {
    id: 104,
    title: "Practice SQL queries",
    subject: "Database Management Systems",
    status: "pending",
    priority: "medium",
    dueDate: new Date("2026-12-12T23:59:59.000Z")
  }
];

// Return only tasks whose status exactly matches the requested status.
function getTasksByStatus(tasks, status) {
  return tasks.filter((task) => task.status === status);
}

// Build a concise overview of the student and their task progress.
function getStudentSummary(student, tasks) {
  const completedTasks = tasks.filter((task) => task.status === "completed").length;
  const pendingTasks = tasks.filter((task) => task.status === "pending").length;
  const inProgressTasks = tasks.filter((task) => task.status === "in-progress").length;

  return `Student: ${student.name}\nSubjects: ${student.enrolledSubjects.join(", ")}\nTotal tasks: ${tasks.length}\nCompleted: ${completedTasks}\nPending: ${pendingTasks}\nIn progress: ${inProgressTasks}`;
}

// Return tasks with due dates earlier than the start of today.
function getOverdueTasks(tasks) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return tasks.filter((task) => {
    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today && task.status !== "completed";
  });
}

// Run the utilities and print their results for a quick manual test.
console.log("Pending tasks:", getTasksByStatus(tasks, "pending"));
console.log("Student summary:\n" + getStudentSummary(student, tasks));
console.log("Overdue tasks:", getOverdueTasks(tasks));

// Export the data and functions so other server modules can reuse them.
module.exports = {
  student,
  tasks,
  getTasksByStatus,
  getStudentSummary,
  getOverdueTasks
};

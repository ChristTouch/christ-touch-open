import { startSimulation, advanceSimulation } from "../src/simulation-engine.ts";
import { estimate } from "../src/roi.ts";
import type { Workflow } from "../src/types.ts";

const workflow: Workflow = {
  id: "example",
  title: "Example reminder",
  description: "Preview a reminder without contacting anyone.",
  industryId: "other",
  objectiveId: "appointment-reminder",
  potentialBenefits: [],
  requirements: [],
  steps: [
    { id: "trigger", type: "trigger", title: "Reminder due", description: "", simulationMessage: "Reminder is due." },
    { id: "consent", type: "condition", title: "Permission check", description: "", simulationMessage: "Permission confirmed." },
    { id: "action", type: "action", title: "Preview reminder", description: "", simulationMessage: "Reminder would be sent." }
  ]
};

let state = startSimulation(workflow);
while (state.status === "running") {
  state = advanceSimulation(workflow, state, { eligible: true });
}
console.log("Simulation:", state.status, state.logs.map(log => log.message));
console.log("ROI estimate (currency amounts in cents):", estimate(["100", "25", "10", "300", "100"]));

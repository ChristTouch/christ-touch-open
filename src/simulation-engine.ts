import type {
  Workflow,
  SimulationState,
  SimulationOptions,
  SimulationLog,
} from "./types.ts";

export function createSimulation(
  workflow: Workflow
): SimulationState {
  return {
    status: "idle",
    activeStep: -1,
    execution: workflow.steps.map((step) => ({
      stepId: step.id,
      status: "pending",
    })),
    logs: [],
  };
}

export function startSimulation(
  workflow: Workflow
): SimulationState {
  return {
    ...createSimulation(workflow),
    status: "running",
  };
}

export function advanceSimulation(
  workflow: Workflow,
  state: SimulationState,
  options: SimulationOptions
): SimulationState {
  if (state.status !== "running") {
    return state;
  }

  const nextIndex = state.activeStep + 1;

  if (nextIndex >= workflow.steps.length) {
    return {
      ...state,
      status: "completed",
    };
  }

  const step = workflow.steps[nextIndex];

  // Demonstrate what happens when a business
  // rule, eligibility check or permission fails.

  if (
    step.type === "condition" &&
    !options.eligible
  ) {
    const blockedLog: SimulationLog = {
      id: `log-${nextIndex}`,
      stepId: step.id,
      status: "warning",
      message:
        "Required conditions were not satisfied. The workflow stopped before executing any customer-facing action.",
    };

    return {
      status: "stopped",
      activeStep: nextIndex,

      execution: state.execution.map(
        (entry, index) => ({
          ...entry,
          status:
            index < nextIndex
              ? "completed"
              : "skipped",
        })
      ),

      logs: [
        ...state.logs,
        blockedLog,
      ],
    };
  }

  const log: SimulationLog = {
    id: `log-${nextIndex}`,
    stepId: step.id,
    status:
      step.type === "delay"
        ? "info"
        : "success",
    message: step.simulationMessage,
  };

  const isLastStep =
    nextIndex === workflow.steps.length - 1;

  return {
    status: isLastStep
      ? "completed"
      : "running",

    activeStep: nextIndex,

    execution: state.execution.map(
      (entry, index) => ({
        ...entry,
        status:
          index <= nextIndex
            ? "completed"
            : "pending",
      })
    ),

    logs: [
      ...state.logs,
      log,
    ],
  };
}

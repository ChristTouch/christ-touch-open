export type IndustryId =
  | "automotive"
  | "restaurant"
  | "real-estate"
  | "home-services"
  | "beauty"
  | "retail"
  | "cleaning"
  | "hospitality"
  | "professional"
  | "other";

export type ObjectiveId =
  | "lead-recovery"
  | "estimate-followup"
  | "retention"
  | "appointment-reminder"
  | "reputation"
  | "intelligent-assistant"
  | "administrative";

export interface Industry {
  id: IndustryId;
  name: string;
  description: string;
  customer: string;
  service: string;
  inquiry: string;
  booking: string;
  repeatService: string;
}

export interface AutomationObjective {
  id: ObjectiveId;
  name: string;
  description: string;
}

export type WorkflowStepType =
  | "trigger"
  | "condition"
  | "delay"
  | "action"
  | "outcome";

export interface WorkflowStep {
  id: string;
  type: WorkflowStepType;
  title: string;
  description: string;
  simulationMessage: string;
}

export interface Workflow {
  id: string;
  title: string;
  description: string;
  industryId: IndustryId;
  objectiveId: ObjectiveId;
  steps: WorkflowStep[];
  potentialBenefits: string[];
  requirements: string[];
}

export type StepStatus =
  | "pending"
  | "running"
  | "completed"
  | "skipped";

export interface ExecutionStep {
  stepId: string;
  status: StepStatus;
}

export interface SimulationLog {
  id: string;
  stepId: string;
  message: string;
  status: "success" | "info" | "warning";
}

export type SimulationStatus =
  | "idle"
  | "running"
  | "completed"
  | "stopped";

export interface SimulationState {
  status: SimulationStatus;
  activeStep: number;
  execution: ExecutionStep[];
  logs: SimulationLog[];
}

export interface SimulationOptions {
  eligible: boolean;
}

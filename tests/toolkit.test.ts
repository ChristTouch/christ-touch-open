import test from "node:test";
import assert from "node:assert/strict";
import { createSimulation, startSimulation, advanceSimulation } from "../src/simulation-engine.ts";
import { estimate } from "../src/roi.ts";
import type { Workflow } from "../src/types.ts";

const workflow: Workflow = {
  id: "test", title: "Test flow", description: "",
  industryId: "other", objectiveId: "administrative",
  potentialBenefits: [], requirements: [],
  steps: [
    { id: "trigger", type: "trigger", title: "", description: "", simulationMessage: "Triggered" },
    { id: "rule", type: "condition", title: "", description: "", simulationMessage: "Rule passed" },
    { id: "wait", type: "delay", title: "", description: "", simulationMessage: "Wait simulated" },
    { id: "action", type: "action", title: "", description: "", simulationMessage: "Action previewed" },
  ],
};

test("creates an idle state with pending steps", () => {
  const s = createSimulation(workflow);
  assert.equal(s.status, "idle");
  assert.equal(s.activeStep, -1);
  assert.ok(s.execution.every(x => x.status === "pending"));
});

test("advances an eligible workflow and records delay as info", () => {
  let s = startSimulation(workflow);
  for (let i=0; i<workflow.steps.length; i++) s = advanceSimulation(workflow,s,{eligible:true});
  assert.equal(s.status, "completed");
  assert.equal(s.logs.length, 4);
  assert.equal(s.logs[2].status, "info");
  assert.ok(s.execution.every(x => x.status === "completed"));
});

test("stops before customer-facing actions when condition fails", () => {
  let s = startSimulation(workflow);
  s = advanceSimulation(workflow,s,{eligible:false});
  s = advanceSimulation(workflow,s,{eligible:false});
  assert.equal(s.status,"stopped");
  assert.equal(s.logs.at(-1)?.status,"warning");
  assert.equal(s.execution[3].status,"skipped");
  assert.equal(advanceSimulation(workflow,s,{eligible:true}),s);
});

test("empty workflows complete without throwing", () => {
  const w = {...workflow,steps:[]};
  assert.equal(advanceSimulation(w,startSimulation(w),{eligible:true}).status,"completed");
});

test("ROI calculation uses cents and computes annual net", () => {
  const r = estimate(["100","25","10","300","100"]);
  assert.ok(r);
  assert.equal(r.monthly,140000);
  assert.equal(r.cost,150000);
  assert.equal(r.net,1650000);
  assert.equal(r.roi,1100);
  assert.equal(r.payback,1);
});

test("returns null for invalid inputs", () => {
  assert.equal(estimate(["-1","25","10","300","100"]), null);
  assert.equal(estimate(["1","2.001","0","0","0"]), null);
  assert.equal(estimate(["1","2"]), null);
});

test("zero costs omit undefined ROI and unprofitable flows omit payback", () => {
  assert.equal(estimate(["1","10","0","0","0"])?.roi,null);
  assert.equal(estimate(["1","1","10","50","1"])?.payback,null);
});

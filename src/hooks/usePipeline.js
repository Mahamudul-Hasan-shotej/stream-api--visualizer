import { useState, useEffect, useRef } from "react";
import { SOURCE, filterFn, mapFn, sleep, COLORS, stageColors } from "../constants";

export function usePipeline() {
  const [elements, setElements] = useState(
    SOURCE.map((v) => ({ value: v, state: "idle", stage: "source", passed: null }))
  );
  const [logs, setLogs] = useState([]);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [result, setResult] = useState([]);
  const [activeStage, setActiveStage] = useState(null);
  const [currentEl, setCurrentEl] = useState(null);
  const [pipelineBuilt, setPipelineBuilt] = useState(false);
  const [phase, setPhase] = useState("idle");
  const logRef = useRef(null);
  const cancelRef = useRef(false);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [logs]);

  const addLog = (msg, type = "info") => {
    setLogs((prev) => [...prev, { msg, type, id: Date.now() + Math.random() }]);
  };

  const reset = () => {
    cancelRef.current = true;
    setTimeout(() => {
      cancelRef.current = false;
      setElements(SOURCE.map((v) => ({ value: v, state: "idle", stage: "source", passed: null })));
      setLogs([]);
      setRunning(false);
      setDone(false);
      setResult([]);
      setActiveStage(null);
      setCurrentEl(null);
      setPipelineBuilt(false);
      setPhase("idle");
    }, 100);
  };

  const run = async () => {
    setRunning(true);
    setDone(false);
    setResult([]);
    setLogs([]);
    cancelRef.current = false;

    setPhase("building");
    addLog("📋 list.stream()  →  source created", "source");
    await sleep(1400);
    if (cancelRef.current) return;

    addLog("🔗 .filter(n -> n % 2 == 0)  →  stage added (NOT executed yet)", "lazy");
    await sleep(1400);
    if (cancelRef.current) return;

    addLog("🔗 .map(n -> n * 3)  →  stage added (NOT executed yet)", "lazy");
    await sleep(1400);
    if (cancelRef.current) return;

    addLog("⚡ .collect()  →  TERMINAL OP — pipeline fires now!", "terminal");
    await sleep(1600);
    if (cancelRef.current) return;

    setPipelineBuilt(true);
    setPhase("flowing");
    addLog("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", "divider");
    addLog("▶ Elements flowing vertically through pipeline...", "info");
    await sleep(1200);

    const collected = [];

    for (let i = 0; i < SOURCE.length; i++) {
      if (cancelRef.current) return;
      const val = SOURCE[i];
      setCurrentEl(i);

      setActiveStage("source");
      setElements((prev) =>
        prev.map((el, idx) => (idx === i ? { ...el, state: "active", stage: "source" } : el))
      );
      addLog(`  [${val}] → enters pipeline`, "element");
      await sleep(1000);
      if (cancelRef.current) return;

      setActiveStage("filter");
      await sleep(800);
      if (cancelRef.current) return;
      const passes = filterFn(val);

      setElements((prev) =>
        prev.map((el, idx) =>
          idx === i ? { ...el, state: passes ? "pass" : "reject", stage: "filter", passed: passes } : el
        )
      );

      if (passes) {
        addLog(`  [${val}] → filter(n%2==0): ✅ PASS`, "pass");
      } else {
        addLog(`  [${val}] → filter(n%2==0): ❌ REJECT — element dropped`, "reject");
        await sleep(1000);
        if (cancelRef.current) return;
        setElements((prev) =>
          prev.map((el, idx) => (idx === i ? { ...el, state: "dropped" } : el))
        );
        await sleep(600);
        continue;
      }
      await sleep(1000);
      if (cancelRef.current) return;

      setActiveStage("map");
      await sleep(800);
      if (cancelRef.current) return;
      const mapped = mapFn(val);

      setElements((prev) =>
        prev.map((el, idx) =>
          idx === i ? { ...el, state: "mapped", mappedValue: mapped, stage: "map" } : el
        )
      );
      addLog(`  [${val}] → map(n*3): ${val} → ${mapped}`, "map");
      await sleep(1000);
      if (cancelRef.current) return;

      setActiveStage("collect");
      await sleep(800);
      if (cancelRef.current) return;
      collected.push(mapped);
      setResult([...collected]);

      setElements((prev) =>
        prev.map((el, idx) =>
          idx === i ? { ...el, state: "collected", stage: "collect" } : el
        )
      );
      addLog(`  [${mapped}] → collected ✓  result so far: [${collected.join(", ")}]`, "collect");
      await sleep(1000);
    }

    if (cancelRef.current) return;

    setActiveStage(null);
    setCurrentEl(null);
    setPhase("done");
    setDone(true);
    addLog("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", "divider");
    addLog(`✅ Pipeline complete! Final result: [${collected.join(", ")}]`, "done");
    setRunning(false);
  };

  const stateColor = (el) => {
    if (el.state === "idle") return "#1e293b";
    if (el.state === "active") return stageColors.source;
    if (el.state === "pass") return COLORS.yellow;
    if (el.state === "reject" || el.state === "dropped") return COLORS.red;
    if (el.state === "mapped") return COLORS.accent;
    if (el.state === "collected") return COLORS.green;
    return "#1e293b";
  };

  const logColor = (type) => {
    if (type === "source") return COLORS.source;
    if (type === "lazy") return "#94a3b8";
    if (type === "terminal") return COLORS.yellow;
    if (type === "element") return "#cbd5e1";
    if (type === "pass") return COLORS.green;
    if (type === "reject") return COLORS.red;
    if (type === "map") return COLORS.accent;
    if (type === "collect") return COLORS.green;
    if (type === "done") return COLORS.green;
    if (type === "divider") return "#334155";
    return "#94a3b8";
  };

  return {
    elements, logs, running, done, result,
    activeStage, currentEl, pipelineBuilt, phase,
    logRef, run, reset, stateColor, logColor,
  };
}
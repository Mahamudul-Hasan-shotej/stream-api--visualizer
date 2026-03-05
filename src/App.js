import { COLORS } from "./constants";
import { usePipeline } from "./hooks/usePipeline";
import Header from "./components/Header";
import PipelineArchitecture from "./components/PipelineArchitecture";
import ElementsGrid from "./components/ElementsGrid";
import ResultBucket from "./components/ResultBucket";
import ConsoleLog from "./components/ConsoleLog";
import Controls from "./components/Controls";

export default function App() {
  const {
    elements, logs, running, done, result,
    activeStage, currentEl, pipelineBuilt, phase,
    logRef, run, reset, stateColor, logColor,
  } = usePipeline();

  return (
    <div style={{ background: COLORS.bg, minHeight: "100vh", fontFamily: "'JetBrains Mono', 'Fira Code', monospace", color: COLORS.text, padding: "24px", boxSizing: "border-box" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: #334155; border-radius: 2px; }
        .el-chip { transition: all 0.3s ease; }
        .stage-box { transition: all 0.3s ease; }
        .pulse { animation: pulse 1s infinite; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.6} }
        .float { animation: float 0.5s ease-out; }
        @keyframes float { from{transform:translateY(4px);opacity:0} to{transform:translateY(0);opacity:1} }
      `}</style>

      <Header />

      <PipelineArchitecture activeStage={activeStage} pipelineBuilt={pipelineBuilt} phase={phase} />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" }}>
        <ElementsGrid elements={elements} currentEl={currentEl} stateColor={stateColor} />
        <ResultBucket result={result} done={done} />
      </div>

      <ConsoleLog logs={logs} running={running} logColor={logColor} logRef={logRef} />

      <Controls run={run} reset={reset} running={running} />

      <div style={{ textAlign: "center", marginTop: "20px", fontSize: "10px", color: "#334155", letterSpacing: "2px" }}>
        JAVA 8 · STREAM API · INTERNAL ARCHITECTURE VISUALIZER
      </div>
    </div>
  );
}

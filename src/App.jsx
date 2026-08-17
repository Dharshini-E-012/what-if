import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import LandingPage from "./components/LandingPage";
import DecisionPage from "./components/DecisionPage";
import SimulationLoading from "./components/SimulationLoading";
import ResultPage from "./components/ResultPage";

function App() {
  const [page, setPage] = useState("landing");
  const [simulationData, setSimulationData] = useState(null);

  const startSimulation = () => {
    setPage("decision");
  };

  const simulate = (data) => {
    setSimulationData(data);
    setPage("loading");
  };

  const simulationComplete = () => {
    setPage("results");
  };

  const newSimulation = () => {
    setSimulationData(null);
    setPage("landing");
  };

  return (
    <AnimatePresence mode="wait">
      {page === "landing" && (
        <motion.div
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <LandingPage onStart={startSimulation} />
        </motion.div>
      )}

      {page === "decision" && (
        <motion.div
          key="decision"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
        >
          <DecisionPage
            onBack={() => setPage("landing")}
            onSimulate={simulate}
          />
        </motion.div>
      )}

      {page === "loading" && (
        <motion.div
          key="loading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <SimulationLoading onComplete={simulationComplete} />
        </motion.div>
      )}

      {page === "results" && simulationData && (
        <motion.div
          key="results"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          <ResultPage
            data={simulationData}
            onBack={newSimulation}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;
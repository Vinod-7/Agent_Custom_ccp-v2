import { createContext, useState } from "react";

export const AgentContext = createContext();

export const AgentProvider = ({ children }) => {
  const [agentName, setAgentName] = useState("");
  const [agentStatus, setAgentStatus] = useState("Offline");

  return (
    <AgentContext.Provider
      value={{
        agentName,
        setAgentName,
        agentStatus,
        setAgentStatus,
      }}
    >
      {children}
    </AgentContext.Provider>
  );
};
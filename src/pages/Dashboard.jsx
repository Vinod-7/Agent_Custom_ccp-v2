import { useEffect, useState } from "react";
import "../styles/Dashboard.css";

import {
  initAmazonConnect,
  acceptCall,
  rejectCall,
  muteCall,
  unmuteCall,
  holdCall,
  resumeCall,
  changeAgentStatus
} from "../services/connectService";

function Dashboard() {

  const [agentName, setAgentName] = useState("Loading...");
  const [agentStatus, setAgentStatus] = useState("Offline");
  const [callerNumber, setCallerNumber] = useState("No Active Call");
  const [agentStates, setAgentStates] = useState([]);

  const [showWidget, setShowWidget] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const [isMuted, setIsMuted] = useState(false);
  const [isOnHold, setIsOnHold] = useState(false);
  const [callAccepted, setCallAccepted] = useState(false);

  useEffect(() => {

    initAmazonConnect(
      setAgentName,
      setAgentStatus,
      setCallerNumber,
      setAgentStates
    );

  }, []);

  return (
    <div className="crm-screen">

      {/* Hidden CCP */}
      <div
        id="ccp-container"
        className="hidden-ccp"
      ></div>

      {/* Header */}
      <div className="top-bar">

        <div className="agent-status">

          <select
            className="status-dropdown"
            value={agentStatus}
            disabled={agentStates.length === 0}
            onChange={(e) =>
              changeAgentStatus(
                e.target.value
              )
            }
          >

            {agentStates.length > 0 ? (

              agentStates.map((state) => (

                <option
                  key={state.name}
                  value={state.name}
                >
                  {state.name}
                </option>

              ))

            ) : (

              <option value="">
                Loading...
              </option>

            )}

          </select>

        </div>

        <h2 className="app-title">
          Agent Custom CCP
        </h2>

        <div
          className="profile-icon"
          onClick={() =>
            setShowProfile(!showProfile)
          }
        >
          👤
        </div>

        {showProfile && (

          <div className="profile-popup">

            <h3>Agent Details</h3>

            <p>
              <strong>Name:</strong> {agentName}
            </p>

            <p>
              <strong>Status:</strong> {agentStatus}
            </p>

            <p>
              <strong>Extension:</strong> 115
            </p>

            <p>
              <strong>Queue:</strong> Support Queue
            </p>

          </div>

        )}

      </div>

      {/* CRM Area */}
      <div className="crm-content">

        <div className="crm-placeholder">

          {/* <h1>
            Welcome to Customer Service Portal
          </h1>

          <p>
            Agent workspace will appear here.
          </p> */}
          {/* <h1>
          Welcome Back 👋
          </h1>

        <p>
          Manage customer interactions, monitor agent activity,
          and handle omnichannel communications from one workspace.
        </p> */}
        <h1>Agent Workspace</h1>

        <p>
        Monitor calls, manage customer interactions,
        and control omnichannel communications
        from a unified Amazon Connect workspace.
        </p>

        </div>

      </div>

      {/* Widget Launcher */}
      <div
        className="widget-launcher"
        onClick={() =>
          setShowWidget(!showWidget)
        }
      >
        🎧
      </div>

      {/* Call Widget */}
      {showWidget && (

        <div className="call-widget">

          <div className="widget-header">

            <h3>Call Dashboard</h3>

            <span
              className="close-widget"
              onClick={() =>
                setShowWidget(false)
              }
            >
              ✖
            </span>

          </div>

          <div className="widget-body">

            <h2>Incoming Call</h2>

            <div className="caller-number">
              {callerNumber}
            </div>

            <div className="call-timer">
              00:00:00
            </div>

            <div className="call-status">
              {agentStatus}
            </div>

          </div>

          <div className="widget-buttons">

            {!callAccepted ? (

              <>
                <button
                  className="accept-btn"
                  onClick={() => {
                    acceptCall();
                    setCallAccepted(true);
                  }}
                >
                  Accept
                </button>

                <button
                  className="reject-btn"
                  onClick={rejectCall}
                >
                  Reject
                </button>
              </>

            ) : (

              <div className="call-controls">

                <button
                  className="control-btn"
                  onClick={() => {

                    if (isMuted) {
                      unmuteCall();
                    } else {
                      muteCall();
                    }

                    setIsMuted(!isMuted);

                  }}
                >
                  {isMuted
                    ? "🔇 Unmute"
                    : "🔊 Mute"}
                </button>

                <button
                  className="control-btn"
                  onClick={() => {

                    if (isOnHold) {
                      resumeCall();
                    } else {
                      holdCall();
                    }

                    setIsOnHold(!isOnHold);

                  }}
                >
                  {isOnHold
                    ? "▶ Resume"
                    : "⏸ Hold"}
                </button>

                <button
                  className="control-btn"
                >
                  🔈 Speaker
                </button>

                <button
                  className="disconnect-btn"
                  onClick={rejectCall}
                >
                  End Call
                </button>

              </div>

            )}

          </div>

        </div>

      )}

    </div>
  );
}

export default Dashboard;
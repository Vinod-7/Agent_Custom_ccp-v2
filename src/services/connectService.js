import "amazon-connect-streams";

let currentContact = null;

export const getCurrentContact = () => {
  return currentContact;
};

// ==========================
// ACCEPT CALL
// ==========================
export const acceptCall = () => {

  console.log(
    "Current Contact:",
    currentContact
  );

  if (!currentContact) {

    console.error(
      "No active contact"
    );

    return;
  }

  try {

    console.log(
      "Contact Status:",
      currentContact.getStatus()
    );

    currentContact.accept({

      success: () => {

        console.log(
          "Call Accepted"
        );

      },

      failure: (error) => {

        console.error(
          "Accept Contact Failed:",
          error
        );

      }

    });

  } catch (error) {

    console.error(
      "Accept Exception:",
      error
    );

  }

};

// ==========================
// REJECT CALL
// ==========================
export const rejectCall = () => {

  if (!currentContact) {
    console.error("No active contact");
    return;
  }

  currentContact.reject({
    success: () => {
      console.log("Call Rejected");
    },
    failure: (error) => {
      console.error(
        "Reject Call Error:",
        error
      );
    }
  });

};
// ==========================
// MUTE CALL
// ==========================
export const muteCall = () => {

  if (!currentContact) {
    console.error("No active contact");
    return;
  }

  const agentConnection =
    currentContact.getAgentConnection();

  agentConnection.mute({
    success: () => {
      console.log("Call Muted");
    },
    failure: (error) => {
      console.error("Mute Failed:", error);
    }
  });

};

// ==========================
// UNMUTE CALL
// ==========================
export const unmuteCall = () => {

  if (!currentContact) {
    console.error("No active contact");
    return;
  }

  const agentConnection =
    currentContact.getAgentConnection();

  agentConnection.unmute({
    success: () => {
      console.log("Call Unmuted");
    },
    failure: (error) => {
      console.error("Unmute Failed:", error);
    }
  });

};

// ==========================
// HOLD CALL
// ==========================
export const holdCall = () => {

  if (!currentContact) {
    console.error("No active contact");
    return;
  }

  currentContact.pause({
    success: () => {
      console.log("Call On Hold");
    },
    failure: (error) => {
      console.error("Hold Failed:", error);
    }
  });

};

// ==========================
// RESUME CALL
// ==========================
export const resumeCall = () => {

  if (!currentContact) {
    console.error("No active contact");
    return;
  }

  currentContact.resume({
    success: () => {
      console.log("Call Resumed");
    },
    failure: (error) => {
      console.error("Resume Failed:", error);
    }
  });

};
// ==========================
// CHANGE AGENT STATUS
// ==========================
export const changeAgentStatus = (
  statusName
) => {

  window.connect.agent((agent) => {

    const states =
      agent.getAgentStates();

    const selectedState =
      states.find(
        (state) =>
          state.name === statusName
      );

    if (!selectedState) {

      console.error(
        "State not found:",
        statusName
      );

      return;
    }

    agent.setState(
      selectedState,
      {
        success: () => {

          console.log(
            "Agent status changed to:",
            statusName
          );

        },

        failure: (error) => {

          console.error(
            "Status change failed:",
            error
          );

        }
      }
    );

  });

};

// ==========================
// AMAZON CONNECT INIT
// ==========================
export const initAmazonConnect = (
  setAgentName,
  setAgentStatus,
  setCallerNumber,
  setAgentStates
) => {

  const ccpContainer =
    document.getElementById("ccp-container");

  console.log("Starting CCP Initialization");

  if (!ccpContainer) {
    console.error("CCP Container not found");
    return;
  }

  if (!window.connect) {
    console.error(
      "Amazon Connect Streams library not loaded"
    );
    return;
  }

  if (window.ccpInitialized) {
    console.log("CCP Already Initialized");
    return;
  }

  window.ccpInitialized = true;

  try {

    window.connect.core.initCCP(
      ccpContainer,
      {
        ccpUrl:
          "https://appxpractice.my.connect.aws/connect/ccp-v2",

        loginPopup: true,
        loginPopupAutoClose: true,

        region: "us-east-1",

        softphone: {
          allowFramedSoftphone: true,
          disableRingtone: false,
        },
      }
    );

    console.log("CCP Initialized");

    // ==========================
    // AGENT EVENTS
    // ==========================

    window.connect.agent((agent) => {

      console.log("AGENT DETECTED");
      const states =
        agent.getAgentStates();

      console.log(
        "Available States:",
        states
      );

      if (setAgentStates &&
        Array.isArray(states)) {

        setAgentStates(states);

      }
      try {

        const config =
          agent.getConfiguration();

        setAgentName(
          config?.username ||
          config?.name ||
          "Unknown Agent"
        );

        const state =
          agent.getState();

        setAgentStatus(
          state?.name || "Offline"
        );

        agent.onStateChange(
          ({ newState }) => {

            console.log(
              "Agent State Changed:",
              newState
            );

            if (newState) {
              setAgentStatus(
                newState.name
              );
            }

          }
        );

      } catch (error) {

        console.error(
          "Agent Error:",
          error
        );

      }

    });

    // ==========================
    // CONTACT EVENTS
    // ==========================

    window.connect.contact((contact) => {

      console.log(
        "Incoming Contact Detected"
      );

      currentContact = contact;
      console.log(
        "Contact Object:",
        contact
      );
      try {

        console.log(
        "Contact Status:",
        contact.getStatus()
      );
      } catch (error) {

      console.error(
        "Status Error:",
        error
      );

  }
      try {

        const endpoint =
          contact
            .getInitialConnection()
            ?.getEndpoint();

        const phoneNumber =
          endpoint?.phoneNumber ||
          "Unknown Number";

        console.log(
          "Caller Number:",
          phoneNumber
        );

        if (setCallerNumber) {
          setCallerNumber(
            phoneNumber
          );
        }

      } catch (error) {

        console.error(
          "Caller Number Error:",
          error
        );

      }

      contact.onIncoming(() => {

        console.log(
          "Incoming Call Ringing"
        );

      });

      contact.onConnecting(() => {

        console.log(
          "Call Connecting"
        );

      });

      contact.onConnected(() => {

        console.log(
          "Call Connected"
        );

      });

      contact.onEnded(() => {

        console.log(
          "Call Ended"
        );

        currentContact = null;

        if (setCallerNumber) {
          setCallerNumber(
            "No Active Call"
          );
        }

      });

    });

  } catch (error) {

    console.error(
      "CCP Initialization Error:",
      error
    );

  }

};
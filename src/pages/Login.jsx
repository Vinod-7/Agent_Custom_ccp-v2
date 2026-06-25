// import "../styles/Login.css";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Login() {

//     const navigate = useNavigate();

//     const [username, setUsername] = useState("");
//     const [password, setPassword] = useState("");

//     const handleLogin = () => {

//         if (!username || !password) {
//             alert("Please enter credentials");
//             return;
//         }

//         navigate("/dashboard");
//     };

//     return (
//         <div className="login-container">

//             <div className="login-card">

//                 <h1> Custom CCP</h1>

//                 <input
//                     type="text"
//                     placeholder="Username"
//                     value={username}
//                     onChange={(e) =>
//                         setUsername(e.target.value)
//                     }
//                 />

//                 <input
//                     type="password"
//                     placeholder="Password"
//                     value={password}
//                     onChange={(e) =>
//                         setPassword(e.target.value)
//                     }
//                 />

//                 <button onClick={handleLogin}>
//                     Login
//                 </button>

//             </div>

//         </div>
//     );
// }

// export default Login;.
import "../styles/Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const handleLogin = () => {
    if (!username || !password) {
      alert("Please enter credentials");
      return;
    }

    navigate("/dashboard");
  };

  return (
    <div className="login-page">

      {/* Background Blur Effects */}
      <div className="bg-circle circle1"></div>
      <div className="bg-circle circle2"></div>
      <div className="bg-circle circle3"></div>

      {/* Left Side */}
      <div className="left-section">

        <div className="brand">
          <div className="logo">🎧</div>

          <div>
            <h2>Custom Agent CCP</h2>
            <span>Amazon Connect Workspace</span>
          </div>
        </div>

        <div className="hero-content">

          <p className="tag">
            OMNICHANNEL CONTACT CENTER PLATFORM
          </p>

          <h1>
            Professional Agent Workspace for
            <span> Amazon Connect</span>
          </h1>

          <p className="description">
            Manage customer calls, agent status, contact details,
            queues, transfers and real-time interactions through a
            modern Custom CCP dashboard.
          </p>

        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>📞 Call Controls</h3>
            <p>
              Answer, Hold, Mute and Disconnect calls
              directly from the workspace.
            </p>
          </div>

          <div className="feature-card">
            <h3>👤 Agent Details</h3>
            <p>
              Display customer information and interaction history
              during live calls.
            </p>
          </div>

          <div className="feature-card">
            <h3>📊 Agent Monitoring</h3>
            <p>
              Track agent availability, queue status and performance
              metrics in real time.
            </p>
          </div>

        </div>
      </div>

      {/* Right Side Login */}

      <div className="right-section">

        <div className="login-card">

          <h1>Welcome Back</h1>

          <p className="subtitle">
            Sign in to access your Custom CCP Workspace
          </p>

          <label>Username</label>

          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="options">

            <label className="remember">
              <input type="checkbox" />
              Remember Me
            </label>

            {/* <span className="forgot">
              Forgot Password?
            </span> */}
            <span
                className="forgot"
                onClick={() => setShowForgotPassword(true)}
                >
                Forgot Password?
                </span>

          </div>

          <button onClick={handleLogin}>
            Login to Workspace
          </button>

          <div className="demo-box">
            <h4>Demo Credentials</h4>
            <p>Username : Username</p>
            <p>Password : Password@123</p>
          </div>
          {showForgotPassword && (
  <div className="forgot-overlay">
    <div className="forgot-modal">

      <div className="forgot-icon">🔐</div>

      <h2>Password Assistance</h2>

      <p className="forgot-message">
        Please contact your IT Support Team to reset
        or unlock your account credentials.
      </p>

      <div className="steps-box">

        <h4>Reset Process</h4>

        <ol>
          <li>Contact your IT Support Team.</li>
          <li>Provide your Employee ID or Username.</li>
          <li>Request a password reset.</li>
          <li>Check your registered email.</li>
          <li>Create a new secure password.</li>
          <li>Login using your updated credentials.</li>
        </ol>

      </div>

      <button
        className="close-btn"
        onClick={() => setShowForgotPassword(false)}
      >
        Got It
      </button>

    </div>
  </div>
)}

        </div>

      </div>

    </div>
    
  );
}

export default Login;
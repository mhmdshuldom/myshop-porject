import { useNavigate } from "react-router-dom";

/**
 * Bottom arrows:
 * - Left arrow  => /login  (כניסה לחשבון)
 * - Right arrow => /register (יצירת חשבון)
 */
export default function AuthSwitchArrows() {
  const navigate = useNavigate();

  return (
    <div className="authSwitch" aria-label="Auth navigation">
      <button
        type="button"
        className="authSwitchBtn left"
        onClick={() => navigate("/login")}
        aria-label="Go to login"
      >
        <span className="authSwitchArrow">⬅</span>
        <span className="authSwitchText">Login / כניסה לחשבון</span>
      </button>

      <button
        type="button"
        className="authSwitchBtn right"
        onClick={() => navigate("/register")}
        aria-label="Go to register"
      >
        <span className="authSwitchText">Register / יצירת חשבון</span>
        <span className="authSwitchArrow">➡</span>
      </button>
    </div>
  );
}

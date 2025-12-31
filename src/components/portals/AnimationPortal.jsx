import ReactDOM from "react-dom";
import "../../styles/portal.css";

export default function AnimationPortal() {
  return ReactDOM.createPortal(
    <div className="modal">
      <div className="modal-content fade">
        Animated Portal
      </div>
    </div>,
    document.getElementById("portal-root")
  );
}

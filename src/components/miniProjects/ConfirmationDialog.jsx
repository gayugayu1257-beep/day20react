import ReactDOM from "react-dom";
import "../../styles/portal.css";

export default function ConfirmationDialog({ onYes, onNo }) {
  return ReactDOM.createPortal(
    <div className="modal">
      <div className="modal-content">
        <p>Are You Sure?</p>
        <button onClick={onYes}>Yes</button>
        <button onClick={onNo}>No</button>
      </div>
    </div>,
    document.getElementById("portal-root")
  );
}

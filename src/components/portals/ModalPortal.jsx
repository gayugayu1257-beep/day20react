import ReactDOM from "react-dom";
import "../../styles/portal.css";

export default function ModalPortal({ children }) {
  return ReactDOM.createPortal(
    <div className="modal-overlay">
      <div className="modal-box">
        {children}
      </div>
    </div>,
    document.getElementById("portal-root")
  );
}

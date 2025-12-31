import ReactDOM from "react-dom";
import "../../styles/portal.css";

export default function ClickOutsidePortal({ close }) {
  return ReactDOM.createPortal(
    <div className="modal" onClick={close}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2>Click Outside To Close</h2>
        <button onClick={close}>Close</button>
      </div>
    </div>,
    document.getElementById("portal-root")
  );
}

import ReactDOM from "react-dom";

export default function NestedPortal() {
  return ReactDOM.createPortal(
    <div>
      Outer Portal
      {ReactDOM.createPortal(
        <p>Inner Portal</p>,
        document.getElementById("portal-root")
      )}
    </div>,
    document.getElementById("portal-root")
  );
}

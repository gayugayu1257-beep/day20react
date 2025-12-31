import ReactDOM from "react-dom";

export default function EventBubblingPortal() {
  return ReactDOM.createPortal(
    <button onClick={() => alert("Portal Button Clicked")}>
      Click Portal Button
    </button>,
    document.getElementById("portal-root")
  );
}

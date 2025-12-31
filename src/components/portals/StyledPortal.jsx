import ReactDOM from "react-dom";

export default function StyledPortal() {
  return ReactDOM.createPortal(
    <div style={{background:"purple", color:"white", padding:20}}>
      Styled Portal Content
    </div>,
    document.getElementById("portal-root")
  );
}

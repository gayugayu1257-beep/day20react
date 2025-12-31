import ReactDOM from "react-dom";

const BasicPortal = () => {
  return ReactDOM.createPortal(
    <div style={{background:"lightblue", padding:"20px"}}>
      Basic Portal Example
    </div>,
    document.getElementById("portal-root")
  );
};

export default BasicPortal;

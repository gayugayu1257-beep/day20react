import ReactDOM from "react-dom";

const ReusablePortal = ({ children }) => {
  return ReactDOM.createPortal(
    children,
    document.getElementById("portal-root")
  );
};

export default ReusablePortal;

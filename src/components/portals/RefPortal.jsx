import ReactDOM from "react-dom";
import { useRef, useEffect } from "react";

export default function RefPortal() {
  const box = useRef();

  useEffect(() => {
    console.log("Portal DOM:", box.current);
  }, []);

  return ReactDOM.createPortal(
    <div ref={box}>Ref Portal Element</div>,
    document.getElementById("portal-root")
  );
}

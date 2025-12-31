import { useState } from "react";
import TooltipPortal from "../portals/TooltipPortal";

export default function TooltipComponent() {
  const [show, setShow] = useState(false);

  return (
    <div
      style={{ position: "relative", display: "inline-block", margin: "50px" }}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      <button>Hover Me</button>

      {show && <TooltipPortal text="I am Tooltip 👋" />}
    </div>
  );
}

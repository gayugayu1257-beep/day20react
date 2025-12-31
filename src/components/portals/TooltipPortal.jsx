import { useState } from "react";
import TooltipPortal from "../portals/TooltipPortal";

export default function TooltipComponent() {
  const [show, setShow] = useState(false);

  return (
    <div
      onMouseEnter={()=>setShow(true)}
      onMouseLeave={()=>setShow(false)}
    >
      Hover Me
      {show && <TooltipPortal text="I am tooltip" />}
    </div>
  );
}

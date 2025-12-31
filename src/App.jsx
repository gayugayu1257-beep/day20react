import { useState } from "react";

/* ---------- PORTALS ---------- */
import BasicPortal from "./components/portals/BasicPortal";
import ModalPortal from "./components/portals/ModalPortal";
import StyledPortal from "./components/portals/StyledPortal";
import EventBubblingPortal from "./components/portals/EventBubblingPortal";
import ClickOutsidePortal from "./components/portals/ClickOutsidePortal";
import NestedPortal from "./components/portals/NestedPortal";
import FormPortal from "./components/portals/FormPortal";
import MultiplePortals from "./components/portals/MultiplePortals";
import TooltipPortal from "./components/portals/TooltipPortal";
import AnimationPortal from "./components/portals/AnimationPortal";
import RefPortal from "./components/portals/RefPortal";
import ReusablePortal from "./components/portals/ReusablePortal";
import PortalWrapper from "./components/portals/PortalWrapper";

/* ---------- MINI PROJECTS ---------- */
import ModalPopup from "./components/miniProjects/ModalPopup";
import TooltipComponent from "./components/miniProjects/TooltipComponent";
import ConfirmationDialog from "./components/miniProjects/ConfirmationDialog";
import ImageLightbox from "./components/miniProjects/ImageLightbox";

/* ---------- STYLE ---------- */
import "./styles/portal.css";

export default function App() {
  const [active, setActive] = useState(null);

  const components = {
    BasicPortal: <BasicPortal />,
    ModalPortal: <ModalPortal />,
    StyledPortal: <StyledPortal />,
    EventBubblingPortal: <EventBubblingPortal />,
    ClickOutsidePortal: <ClickOutsidePortal />,
    NestedPortal: <NestedPortal />,
    FormPortal: <FormPortal />,
    MultiplePortals: <MultiplePortals />,
    TooltipPortal: <TooltipPortal />,
    AnimationPortal: <AnimationPortal />,
    RefPortal: <RefPortal />,
    ReusablePortal: <ReusablePortal />,
    PortalWrapper: <PortalWrapper />,

    ModalPopup: <ModalPopup />,
    TooltipComponent: <TooltipComponent />,
    ConfirmationDialog: <ConfirmationDialog />,
    ImageLightbox: <ImageLightbox />,
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>React Portals Full Demo</h1>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
        {Object.keys(components).map((name) => (
          <button
            key={name}
            onClick={() => setActive(name)}
            style={{
              padding: "8px 14px",
              borderRadius: "6px",
              cursor: "pointer",
              border: "1px solid black",
              background: active === name ? "black" : "white",
              color: active === name ? "white" : "black",
            }}
          >
            {name}
          </button>
        ))}
      </div>

      <hr style={{ margin: "30px 0" }} />

      <div>{active ? components[active] : <h2>Select something to view</h2>}</div>
    </div>
  );
}

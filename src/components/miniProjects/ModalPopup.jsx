import { useState } from "react";
import ModalPortal from "../portals/ModalPortal";

export default function ModalPopup() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Open Modal</button>

      {open && (
        <ModalPortal>
          <h2>Modal Popup</h2>
          <p>This is modal content rendered using React Portal 🚀</p>
          <button onClick={() => setOpen(false)}>Close</button>
        </ModalPortal>
      )}
    </>
  );
}

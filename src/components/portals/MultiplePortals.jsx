import ReactDOM from "react-dom";

export default function MultiplePortals() {
  ReactDOM.createPortal(<div>Portal One</div>, document.getElementById("portal-root"));
  return ReactDOM.createPortal(<div>Portal Two</div>, document.body);
}

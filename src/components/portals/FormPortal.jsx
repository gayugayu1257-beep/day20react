import ReactDOM from "react-dom";

export default function FormPortal() {
  function handleSubmit(e){
    e.preventDefault();
    alert("Form Submitted");
  }

  return ReactDOM.createPortal(
    <form onSubmit={handleSubmit}>
      <input placeholder="Enter name"/>
      <button>Submit</button>
    </form>,
    document.getElementById("portal-root")
  );
}

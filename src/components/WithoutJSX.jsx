import React from "react";

function Withoutjsx() {
  return React.createElement(
    "div",
    null,
    React.createElement("h1", null, "WithoutJSX"),
    React.createElement("h2", null, "Name : Saurabh Sharma"),
    React.createElement("h2", null, "Add.No : 23SCSE1012764"),
    React.createElement("button", null, "Click me")
  );
}

export default Withoutjsx;

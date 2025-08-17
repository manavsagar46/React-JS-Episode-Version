import React from "react";
import ReactDOM from "react-dom/client";

// React Element
const heading = React.createElement(
  "h4",
  {},
  "Welcome to React JS hellooo world - REACT JS ELEMENT"
);

// JSX
const jsxHeading = (
  <>
    <h1 id="jsxhead">Hello this is JSX</h1>
    <div>
      <h2>This is h2 heading</h2>
    </div>
  </>
);

//! Components :
// Class based Component
// Functional Component
// ! NOTE : We can write JS inside braces "{   }" in JSX.

const Title = () => {
  return <h1>This is Title Component</h1>;
};

const Heading = () => {
  return (
    <div>
      <h1>Title Functional Component...</h1>

      {/* putting Component indise a Component */}
      <Title />

      {/* putting Component indise a Component */}
      <Title></Title>

      {/* putting and invoking JS function inside JSX , bc at the end of the day it is just a JS function */}
      {Title()}

      {/* putting react element inside Component */}
      {heading}

      {/* we can write any js code inside these braces */}
      <h3>Doing Addition indside JSX : {100 + 300}</h3>

      <h1>I am Functional Component....1</h1>
      <p>This is para tag..PARAGRAPH</p>
      <h1>I am Functional Component....2</h1>
    </div>
  );
};

// console.log(heading);
// console.log(jsxHeading);

const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(heading);
// root.render(jsxHeading);
root.render(<Heading />);

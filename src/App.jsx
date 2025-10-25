import React, { Component } from "react";
import Card from "./Card.jsx";

class App extends Component {
  render() {
    return (
      <div className="d-flex flex-wrap justify-content-around p-4">
        <Card title="Hi!" />

        <Card text="How are you?" />

        <Card title="Hi!" text="How are you?" />
      </div>
    );
  }
}

export default App;

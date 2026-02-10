import React, { Component } from "react";
import Home from "./components/Home.jsx";
import About from "./components/About.jsx";

import {
  BrowserRouter,Routes,Route} from 'react-router-dom'

export default class App extends Component {
  render() {
    return (
      <div>
        <BrowserRouter>
          <nav>
            <Link to="/" style={{ marginRight: "15px" }}>
              Home
            </Link>

            <Link to="/about">
              About
            </Link>
          </nav>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </BrowserRouter>
      </div>
    );
  }
}



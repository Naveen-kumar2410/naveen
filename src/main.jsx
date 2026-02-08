import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Dreamhouse from "./Dreamhouse";
//import Apage from "./Apage";
import Songs from "./Songs";
import "./index.css";
import Food from "./Food";
import Art from "./Art";
import Skills from "./Skills";
import Birthday from "./components/Birthday";
import Meet from "./Meet";
import Notebook from "./Notebook";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/dreamhouse" element={<Dreamhouse />} />
      <Route path="/songs" element={<Songs />} />
      <Route path="/food" element={<Food />} />
      <Route path="/art" element={<Art />} />
      <Route path="/skill" element={<Skills />} />
      <Route path="/birthday" element={<Birthday />} />
      <Route path="/meet" element={<Meet />} />
      <Route path="/notebook" element={<Notebook />} />
    
    </Routes>
  </BrowserRouter>
);

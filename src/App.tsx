// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import "./App.css";
import Home from "./app/home";

function App() {
  return (
    <Router>
   
     

    
      <div className="">
        <Routes>
          <Route path="/" element={<Home />} />
      
        </Routes>
      </div>
    </Router>
  );
}

export default App;

// frontend/src/App.jsx
import React from "react"; // ✅ Important!
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./store";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ResumeEditor from "./pages/ResumeEditor";

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/resume/:id?" element={<ResumeEditor />} />
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;

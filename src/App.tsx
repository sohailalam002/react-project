import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Language from "./pages/Language";
import Country from "./pages/Country";
import Layout from "./components/Layout";
import Authentication from "./pages/Authentication";
import State from "./pages/State";
import District from"./pages/District";
import ImageUpload from"./pages/ImageUpload";
import RadioButton from"./pages/RadioButton";
import Searching from"./pages/Searching";
import Pagination from"./pages/Pagination";
import ExportCSV from"./pages/Export CSV";
import Checkbox from"./pages/Checkbox";
import MultiSelectDropdown from"./pages/MultiSelectDropdown";
const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <div className="d-flex">
          <Sidebar />
          <div className="flex-grow-1 p-4">
            <Routes>
              <Route path="/language" element={<Language />} />
              <Route path="/country" element={<Country />} />
              <Route path="/authentication" element={<Authentication/>} />
              <Route path="/state" element={<State/>} />
              <Route path="/District" element={<District/>}/>
              <Route path="/ImageUpload" element={<ImageUpload />} />
              <Route path="/RadioButton" element={<RadioButton/>} />
              <Route path="/Searching" element={<Searching/>} />
              <Route path="/Pagination" element={<Pagination/>} />
              <Route path="/ExportCSV" element={<ExportCSV/>} />
              <Route path="/Checkbox" element={<Checkbox/>} />
                <Route path="/MultiSelectDropdown" element={<MultiSelectDropdown/>} />
            </Routes>
          </div>
        </div>
      </Layout>
    </Router>
  );
};

export default App;

import { Routes, Route } from "react-router-dom";
import Home from "./screens/Home";
import Layout from "./Layout";
import Main from "./screens/Main";
import Detail from "./screens/Main/Detail";
import Entry from "./screens/Main/Entry";
import ProtectedLayout from "./Student/ProtectedLayout";

function App() {
  return (
    <div className="container mx-auto">
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route element={<ProtectedLayout />}>
            <Route path="/main" element={<Main />} />
            <Route path="/student/:id" element={<Detail />} />
            <Route path="/entry" element={<Entry />} />
          </Route>
        </Route>
      </Routes>
    </div>
  );
}

export default App;

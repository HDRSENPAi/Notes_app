import { Route, Routes } from "react-router";
import HomePage from "./pages/homePage";
import Create from "./pages/create";
import NoteDetail from "./pages/noteDetail";

const App = () => {
  return (
    <div className="relative size-full" data-theme="forest">
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_60%,#00FF9D40_100%)]" />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<Create />} />
        <Route path="/note/:id" element={<NoteDetail />} />
      </Routes>
    </div>
  );
};

export default App;

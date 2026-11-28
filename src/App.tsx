import { Navigate, Route, Routes } from "react-router-dom";
import DesainFotoPage from "./pages/DesainFotoPage";
import GameDesignPage from "./pages/GameDesignPage";
import HomePage from "./pages/HomePage";
import VideoMotionPage from "./pages/VideoMotionPage";
import WebUiUxPage from "./pages/WebUiUxPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/karya/web-uiux" element={<WebUiUxPage />} />
      <Route path="/karya/game-design" element={<GameDesignPage />} />
      <Route path="/karya/video-motion" element={<VideoMotionPage />} />
      <Route path="/karya/desain-foto" element={<DesainFotoPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

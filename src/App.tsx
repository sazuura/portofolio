import { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { LanguageRefreshOverlay } from "./components/organisms/LanguageRefreshOverlay";
import HomePage from "./pages/HomePage";

const WebUiUxPage = lazy(() => import("./pages/WebUiUxPage"));
const GameDesignPage = lazy(() => import("./pages/GameDesignPage"));
const VideoMotionPage = lazy(() => import("./pages/VideoMotionPage"));
const DesainFotoPage = lazy(() => import("./pages/DesainFotoPage"));

export default function App() {
  return (
    <>
      <LanguageRefreshOverlay />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/karya/web-uiux" element={<WebUiUxPage />} />
          <Route path="/karya/game-design" element={<GameDesignPage />} />
          <Route path="/karya/video-motion" element={<VideoMotionPage />} />
          <Route path="/karya/desain-foto" element={<DesainFotoPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}

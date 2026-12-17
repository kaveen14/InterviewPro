import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import { ToastProvider } from "./components/ToastProvider";
import Dashboard from "./pages/Dashboard";
import ProfilePage from "./pages/ProfilePage";
import SkillsPage from "./pages/SkillsPage";
import ExperiencePage from "./pages/ExperiencePage";
import ProjectsPage from "./pages/ProjectsPage";
import EducationPage from "./pages/EducationPage";
import InterviewMode from "./pages/InterviewMode";

function MainLayout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">{children}</main>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          {/* Interview mode — full screen, no sidebar */}
          <Route path="/interview" element={<InterviewMode />} />

          {/* Main app with sidebar */}
          <Route path="/" element={<MainLayout><Dashboard /></MainLayout>} />
          <Route path="/profile" element={<MainLayout><ProfilePage /></MainLayout>} />
          <Route path="/skills" element={<MainLayout><SkillsPage /></MainLayout>} />
          <Route path="/experience" element={<MainLayout><ExperiencePage /></MainLayout>} />
          <Route path="/projects" element={<MainLayout><ProjectsPage /></MainLayout>} />
          <Route path="/education" element={<MainLayout><EducationPage /></MainLayout>} />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}

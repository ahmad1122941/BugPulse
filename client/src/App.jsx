import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import BugsListPage from "./pages/BugsListPage.jsx";
import NewBugPage from "./pages/NewBugPage.jsx";
import BugDetailPage from "./pages/BugDetailPage.jsx";
import EditBugPage from "./pages/EditBugPage.jsx";
import SprintBoardPage from "./pages/SprintBoardPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<DashboardPage />} />
        <Route path="bugs" element={<BugsListPage />} />
        <Route path="bugs/new" element={<NewBugPage />} />
        <Route path="bugs/:id" element={<BugDetailPage />} />
        <Route path="bugs/:id/edit" element={<EditBugPage />} />
        <Route path="board" element={<SprintBoardPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

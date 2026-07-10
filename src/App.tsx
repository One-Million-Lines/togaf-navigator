import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppShell } from "@/components/layout/AppShell";
import { FloatingNav } from "@/components/FloatingNav";

import { HomePage } from "@/pages/HomePage";
import { MapPage } from "@/pages/MapPage";
import { ConceptsPage } from "@/pages/ConceptsPage";
import { AdmPage } from "@/pages/AdmPage";
import { DomainsPage } from "@/pages/DomainsPage";
import { TechniquesPage } from "@/pages/TechniquesPage";
import { ApplyingPage } from "@/pages/ApplyingPage";
import { ContentPage } from "@/pages/ContentPage";
import { GovernancePage } from "@/pages/GovernancePage";
import { ScenariosPage } from "@/pages/ScenariosPage";
import { ComparisonsPage } from "@/pages/ComparisonsPage";
import { TemplatesPage } from "@/pages/TemplatesPage";
import { TricksPage } from "@/pages/TricksPage";
import { QuizPage } from "@/pages/QuizPage";
import { BookmarksPage } from "@/pages/BookmarksPage";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <TooltipProvider delayDuration={150}>
        <AppShell>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/concepts" element={<ConceptsPage />} />
            <Route path="/adm" element={<AdmPage />} />
            <Route path="/domains" element={<DomainsPage />} />
            <Route path="/techniques" element={<TechniquesPage />} />
            <Route path="/applying" element={<ApplyingPage />} />
            <Route path="/content" element={<ContentPage />} />
            <Route path="/governance" element={<GovernancePage />} />
            <Route path="/scenarios" element={<ScenariosPage />} />
            <Route path="/comparisons" element={<ComparisonsPage />} />
            <Route path="/templates" element={<TemplatesPage />} />
            <Route path="/tricks" element={<TricksPage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/bookmarks" element={<BookmarksPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </AppShell>
        <FloatingNav position="bottom-right" />
      </TooltipProvider>
    </BrowserRouter>
  );
}

export default App;

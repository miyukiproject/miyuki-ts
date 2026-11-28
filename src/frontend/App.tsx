import "./helpers/editorConfig";
import "./App.css";
import { HashRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";
import "./i18n";
import { BookView } from "./components/Book/BookView";
import { Chapter } from "./components/Chapter/Chapter";
import { Appendix } from "./components/Chapter/Appendix";
import { Lesson } from "./components/Lesson/Lesson";
import Exercise from "./Exercise/Exercise";
import { ProgressProvider } from "./contexts/ProgressContext";
import { ContentProvider } from "./contexts/ContentContext";
import { useActiveBook } from "./hooks/useContent";
import { ContentGate, ProgressGate } from "./components/Gates";
import { NotFound } from "./components/NotFound";
import { ChapterScope, ExerciseScope, LessonScope } from "./routing/scopes";

function AppRoutes() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<BookView />} />
        <Route path="/chapters/:chapterId" element={<ChapterScope />}>
          <Route index element={<Chapter />} />
          <Route path="appendix" element={<Appendix />} />
          <Route path="lessons/:lessonId" element={<LessonScope />}>
            <Route index element={<Lesson />} />
            <Route path="exercises/:exerciseId" element={<ExerciseScope />}>
              <Route index element={<Exercise />} />
            </Route>
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </HashRouter>
  );
}

function ActiveBookProviders() {
  const { id } = useActiveBook();
  return (
    <ProgressProvider bookId={id}>
      <ProgressGate>
        <AppRoutes />
      </ProgressGate>
    </ProgressProvider>
  );
}

function App() {
  return (
    <ContentProvider>
      <ContentGate>
        <ActiveBookProviders />
      </ContentGate>
    </ContentProvider>
  );
}

export default App;

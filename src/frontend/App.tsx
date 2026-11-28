import "./helpers/editorConfig";
import "./App.css";
import { HashRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";
import "./i18n";
import { BookView } from "./components/Book/BookView";
import { Chapter } from "./components/Chapter/Chapter";
import { Lesson } from "./components/Lesson/Lesson";
import Exercise from "./Exercise/Exercise";
import { ProgressProvider } from "./contexts/ProgressContext";
import { ContentProvider, useContent } from "./contexts/ContentContext";

function ContentWrapper() {
  const { activeBookId } = useContent()
  return (
    <ProgressProvider bookId={activeBookId}>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<BookView />} />
          <Route path="/chapters/:chapterId" element={<Chapter />} />
          <Route
            path="/chapters/:chapterId/lessons/:lessonId"
            element={<Lesson />}
          />
          <Route
            path="/chapters/:chapterId/lessons/:lessonId/exercises/:exerciseId"
            element={<Exercise />}
          />
        </Routes>
      </HashRouter>
    </ProgressProvider>
  );
}

function App() {
  return (
    <ContentProvider>
      <ContentWrapper></ContentWrapper>
    </ContentProvider>
  );
}
export default App;

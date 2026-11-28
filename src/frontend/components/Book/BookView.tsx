import { ChapterList } from "../Chapter/ChapterList";
import { PageLayout } from "../PageLayout";
import { BookHeader } from "./BookHeader";

export const BookView = () => (
  <PageLayout>
    <BookHeader />
    <ChapterList />
  </PageLayout>
);

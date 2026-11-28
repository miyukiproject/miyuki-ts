import { PageLayout } from "../PageLayout";
import { ChapterHeader } from "./ChapterHeader";
import { LessonsList } from "../Lesson/LessonsList";
import { AppendixLink } from "../AppendixLink";

export const Chapter = () => {
  return (
    <PageLayout>
      <ChapterHeader />
      <LessonsList />
      <AppendixLink />
    </PageLayout>
  );
};

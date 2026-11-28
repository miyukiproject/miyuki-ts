import { useTranslation } from "react-i18next";
import { Heading1 } from "../Title"
import { useParams } from "react-router-dom";
import { useContent } from "../../contexts/ContentContext";

export const LessonHeader = () => {
    const { t } = useTranslation();
    const { chapterId, lessonId } = useParams()

    const { getChapter, getLesson} = useContent()

    const chapter = getChapter(chapterId)
    const lesson = getLesson(lessonId, chapterId)

    return <div className="flex justify-between items-center mb-6">
        <Heading1>
            {t("lessonTitle", { number: Number(lessonId) + 1, name: lesson!.name })}
        </Heading1>
        <div className="text-4xl font-bold">
            <i className={`da da-${chapter!.language?.name}`}></i>
        </div>
    </div>
}
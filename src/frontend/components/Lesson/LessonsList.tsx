import { Heading2 } from "../Title"
import { useTranslation } from "react-i18next"
import { LessonCard } from "./LessonCard"
import { useContent } from "../../contexts/ContentContext"
import { useParams } from "react-router-dom"

export const LessonsList = () => {
    const { t } = useTranslation();
    const {getChapter} = useContent()
    const { chapterId } = useParams()
    const chapter = getChapter(chapterId)
    if(!chapter) return

    return <section>
        <Heading2>{t("lessons")}</Heading2>

        {chapter?.lessons.map((lesson, index) => (
            <LessonCard key={index} chapterId={Number(chapterId)} lesson={lesson} id={index}/>
        ))}
    </section>
}
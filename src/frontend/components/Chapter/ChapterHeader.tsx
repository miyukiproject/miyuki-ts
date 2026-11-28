import { useTranslation } from "react-i18next"
import { Description } from "../Description"
import { Heading1 } from "../Title"
import { useContent } from "../../contexts/ContentContext"
import { useParams } from "react-router-dom"

export const ChapterHeader = () => {
    const { t } = useTranslation();
    const { chapterId } = useParams()
    const { getChapter } = useContent()
    const chapter = getChapter(chapterId)
    if(!chapter) return

    return <header className="mb-8">
        <Heading1>
            {t("chapterTitle", { number: Number(chapterId) + 1, name: chapter.name })}
        </Heading1>

        <Description className="bg-white p-4 flex gap-4">
            {chapter.description}
        </Description>
    </header>
}
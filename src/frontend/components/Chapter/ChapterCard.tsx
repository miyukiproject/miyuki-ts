import { Link } from "react-router-dom";
import { Heading3 } from "../Title";
import { Description } from "../Description";
import type { Chapter } from "../../../shared/content/types";
import { paths } from "../../routing/paths";

type ChapterCardProps = {
  index: number
  chapter: Chapter
}

export const ChapterCard = ({ index, chapter }: ChapterCardProps) => (
  <div className="p-4">
    <Heading3>
      {index + 1}.{" "}
      <Link
        to={paths.chapter(index)}
        className="text-mumuki-skyblue hover:underline">
        {chapter.name}
      </Link>
    </Heading3>
    <div className="flex gap-4">
      <img
        src={chapter.imageUrl}
        alt=""
        className="h-20 w-20 object-contain"
      />
      {chapter.description !== undefined && (
        <Description className="text-justify">{chapter.description}</Description>
      )}
    </div>
  </div>
);
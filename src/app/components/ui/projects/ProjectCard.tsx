import { Button } from "../Button";

type ProjectCardProps = {
  id: string;
  name: string;
  content: string;
  src: string;
  viewProjectLink?: string;
  lineClamp?: number;
};

export function ProjectCard({
  id,
  name,
  content,
  src,
  viewProjectLink,
  lineClamp,
}: ProjectCardProps) {
  return (
    <div className="w-full min-w-80 max-w-120 flex flex-col gap-4 text-[#7aa2f7]">
      <div className="flex gap-4">
        <h2>{name}</h2>
        <p className="text-[#565f89] italic">{`// ${id}`}</p>
      </div>
      <div className="rounded-lg overflow-hidden border border-[#7aa2f7]">
        <div className="w-full">
          <img
            alt={name}
            src={src}
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="flex flex-col gap-4 p-4 text-xs border-t border-[#7aa2f7]">
          <p
            className={`text-[#c8d3f5] overflow-hidden`}
            style={{
              display: "-webkit-box",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: lineClamp,
              minHeight: `calc(${lineClamp} * 1lh)`,
            }}
          >
            {content}
          </p>

          <Button
            isDisabled={!viewProjectLink}
            className="self-start"
            text="view-project"
            onClick={() => window.open(viewProjectLink, "_blank")}
          />
        </div>
      </div>
    </div>
  );
}

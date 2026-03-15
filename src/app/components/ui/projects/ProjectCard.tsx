import { Button } from "../Button";

type ProjectCardProps = {
  name: string;
  content: string;
  src: string;
  viewProjectLink?: string;
  lineClamp?: number;
};

export function ProjectCard({
  name,
  content,
  src,
  viewProjectLink,
  lineClamp,
}: ProjectCardProps) {
  return (
    <div className="w-full max-w-92 flex flex-col gap-4 text-[#7aa2f7]">
      <div>
        <h2>{name}</h2>
      </div>
      <div className="rounded-lg overflow-hidden border border-[#7aa2f7]">
        <div className="h-30 w-full">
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

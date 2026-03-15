import { Button } from "./ui/Button";
import { ProjectCard } from "./ui/projects/ProjectCard";

function Sut() {
  return (
    <>
      <ProjectCard
        name="Teste"
        src="/test.png"
        content="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type"
        viewProjectLink=""
      />
      <ProjectCard
        name="Teste 2"
        src="/test.png"
        content="Lorem"
        viewProjectLink=""
      />
    </>
  );
}

export function Dev() {
  return (
    <div className="flex items-center justify-center h-screen w-full bg-[#222436] text-[#a9b1d6] font-mono select-none relative overflow-hidden">
      {Sut()}
    </div>
  );
}

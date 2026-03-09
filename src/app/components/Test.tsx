import { fetchUserRepos } from "../../lib/githubClient";

export function Test() {
  fetchUserRepos();

  return (
    <div className="flex justify-center items-center h-screen w-full bg-[#222436] text-[#a9b1d6] font-mono select-none relative overflow-hidden"></div>
  );
}

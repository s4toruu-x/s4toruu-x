import { Background } from "./components/layout/Background";
import { ProfileCard } from "./components/sidebar/ProfileCard";
import { TechStack } from "./components/sidebar/TechStack";
import { Timeline } from "./components/timeline/Timeline";
import { projects } from "./data/projects";
import { stack } from "./data/stack";

const App = () => {
  return (
    <main className="relative min-h-screen overflow-clip bg-zinc-950 text-white px-6 py-16">
      <Background />

      <div className="relative mx-auto flex max-w-4xl flex-col-reverse gap-12 lg:flex-row lg:items-start">
        <Timeline title="Projects" projects={projects} />

        <aside className="flex w-full shrink-0 flex-col gap-6 lg:w-72">
          <ProfileCard />
          <TechStack stack={stack} />
        </aside>
      </div>
    </main>
  );
};

export default App;

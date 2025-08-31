"use client";

import * as home from "./imports";

const Index = () => {
  const [showProjects, setShowProjects] = home.useState(true);
  const [showPriority, setShowPriority] = home.useState(true);
  const [custmer_name, setCustomer_name] = home.useState<string>("Abdulrahman");
  const dispatch = home.useAppDispatch();
  const isSidebarCollapsed = home.useAppSelector(
    (state) => state.global.isSidebarCollapsed,
  );
  const {
    data: projects,
    isLoading,
    isError,
    error,
  } = home.useGetProjectsQuery();

  const sidebarClassnames = `fixed flex flex-col h-[100%] shadow-xl transition-all duration-300 h-full z-40  bg-white ${isSidebarCollapsed ? "w-0 hidden" : "w-64"}`;
  const contentWrapperRef = home.useRef<HTMLDivElement>(null);

  return (
    <div className={sidebarClassnames}>
      <div className="mb-10 flex h-[100%] w-full flex-col justify-start">
        <div className="sticky top-0 z-50 bg-white">
          <div className="flex min-h-[56px] w-64 items-center justify-between px-6 pt-3">
            <div className="text-xl font-bold text-gray-800">INFERNOLIST</div>
            {isSidebarCollapsed ? null : (
              <button
                className="cursor-pointer py-3"
                onClick={() => {
                  dispatch(home.setIsSidebarCollapsed(!isSidebarCollapsed));
                }}
              >
                <home.X className="h-6 w-6 cursor-pointer text-gray-800 hover:text-gray-500"></home.X>
              </button>
            )}
          </div>
          <div className="flex items-center gap-0 border-y-[1.5px] border-gray-200 px-8 py-4">
            <home.Image
              src="/logo.png"
              alt="logo"
              width={40}
              height={40}
            ></home.Image>
            <div className="">
              <h3 className="text-md ml-4 font-bold tracking-wide">
                {`${custmer_name}`}&apos;s Team
              </h3>
              <div className="mt-1 ml-5 flex items-start gap-2">
                <home.LockIcon className="mt-[0.1rem] h-3 w-3 text-gray-500"></home.LockIcon>
                <p className="text-xs text-gray-500">Private</p>
              </div>
            </div>
          </div>
        </div>

        <div ref={contentWrapperRef} className="flex-1 overflow-y-auto pb-20">
          <nav className="z-10 w-full">
            <home.SidebarLink icon={home.HomeIcon} label="Home" href="/" />
            <home.SidebarLink
              icon={home.Briefcase}
              label="Timeline"
              href="/timeline"
            />
            <home.SidebarLink icon={home.User} label="Users" href="/users" />
            <home.SidebarLink icon={home.Users} label="Teams" href="/teams" />
            <home.SidebarLink
              icon={home.Search}
              label="Search"
              href="/search"
            />
            <home.SidebarLink
              icon={home.Settings}
              label="Settings"
              href="/settings"
            />
          </nav>

          <button
            onClick={() => setShowProjects((prev) => !prev)}
            className="flex w-full items-center justify-between px-8 py-3 text-gray-500"
          >
            <span className="">Projects</span>
            {showProjects ? (
              <home.ChevronUp className="h-5 w-5 cursor-pointer" />
            ) : (
              <home.ChevronDown className="h-5 w-5 cursor-pointer" />
            )}
          </button>

          {showProjects &&
            projects?.map((project) => (
              <home.SidebarLink
                key={project.id}
                icon={home.Briefcase}
                label={project.name}
                href={`/projects/${project.id}`}
              />
            ))}

          <button
            onClick={() => setShowPriority((prev) => !prev)}
            className="flex w-full items-center justify-between px-8 py-3 text-gray-500"
          >
            <span className="">Priority</span>
            {showPriority ? (
              <home.ChevronUp className="h-5 w-5 cursor-pointer" />
            ) : (
              <home.ChevronDown className="h-5 w-5 cursor-pointer" />
            )}
          </button>
          {showPriority && (
            <>
              <home.SidebarLink
                icon={home.AlertCircle}
                label="Urgent"
                href="/priority/urgent"
              />
              <home.SidebarLink
                icon={home.ShieldAlert}
                label="High"
                href="/priority/high"
              />
              <home.SidebarLink
                icon={home.AlertTriangle}
                label="Medium"
                href="/priority/medium"
              />
              <home.SidebarLink
                icon={home.AlertOctagon}
                label="Low"
                href="/priority/low"
              />
              <home.SidebarLink
                icon={home.Layers3}
                label="Backlog"
                href="/priority/backlog"
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;

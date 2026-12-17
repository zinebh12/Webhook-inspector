import EndpointsList from "@/features/endpoints/components/EndpointsList";
import NewEndpoint from "@/features/newEndpoint/components/NewEndpointForm";

const SideBar = () => {
  return (
    <div className="sticky top-0 flex h-screen min-h-0 w-full flex-col bg-sidebar-background px-2 md:w-1/4 md:border-r border-border-default md:pr-2">
      <NewEndpoint />

      <div className="mt-8 min-h-0 flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-pink-700 scrollbar-track-json-background hover:scrollbar-thumb-pink-500 rounded-xl bg-json-background">
        <EndpointsList />
      </div>
    </div>
  );
};

export default SideBar;

import { renderToString } from "react-dom/server";
import { HelmetProvider, HelmetServerState } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Router as WouterRouter } from "wouter";
import { TooltipProvider } from "@/components/ui/tooltip";

import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import WhyChooseUs from "./pages/WhyChooseUs";
import Rentals from "./pages/Rentals";

type PageComponent = () => JSX.Element;

const ROUTE_MAP: Record<string, PageComponent> = {
  "/": Home,
  "/services": Services,
  "/about": About,
  "/contact": Contact,
  "/why-choose-us": WhyChooseUs,
  "/rentals": Rentals,
};

function makeStaticHook(url: string) {
  return () => [url, () => {}] as [string, (to: string) => void];
}

export function render(url: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const queryClient = new QueryClient();
  const PageComponent = ROUTE_MAP[url] ?? Home;

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter hook={makeStaticHook(url) as any}>
            <PageComponent />
          </WouterRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );

  const helmet = helmetContext.helmet;

  return {
    html,
    title: helmet?.title?.toString() ?? "",
    meta: helmet?.meta?.toString() ?? "",
    link: helmet?.link?.toString() ?? "",
    script: helmet?.script?.toString() ?? "",
  };
}

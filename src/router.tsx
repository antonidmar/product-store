import { createRouter as createTanstackRouter } from "@tanstack/react-router";
import { routeTree } from "./router/index";

export function createRouter() {
  return createTanstackRouter({
    routeTree,
    defaultPreload: "intent",
    context: {
      routerState: undefined as unknown,
    },
  });
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof createRouter>;
  }
}

import React from "react";
import { render } from "@testing-library/react";
import type { RenderOptions } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const customRender = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, "wrapper">
) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  return render(ui, {
    wrapper: ({ children }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    ),
    ...options,
  });
};

export {
  screen,
  waitFor,
  fireEvent,
  within,
  getByRole,
  getByText,
  getByPlaceholderText,
  getByTestId,
  queryByRole,
  queryByText,
  queryByPlaceholderText,
  queryByTestId,
  findByRole,
  findByText,
  findByPlaceholderText,
  findByTestId,
} from "@testing-library/react";

export { customRender as render };

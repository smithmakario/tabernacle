import "../styles/globals.css";
import Head from "next/head";
import { StyledEngineProvider } from "@mui/material/styles";
import { useState } from "react";
import { Router } from "next/router";
import TopBarProgress from "react-topbar-progress-indicator";
import { DefaultSeo } from "next-seo";
import SEO from "../next-seo.config";
import GlobalContext from "../lib/GlobalContext";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import StoreProvider from "../shared/store/store-provider";
import { Toaster } from "react-hot-toast";

const queryClient = new QueryClient();

function MyApp({ Component, pageProps }) {
  const [progress, setProgress] = useState(false);

  Router.events.on("routeChangeStart", () => {
    setProgress(true);
  });

  Router.events.on("routeChangeComplete", () => {
    setProgress(false);
  });

  const theme = createTheme({
    breakpoints: {
      values: {
        xs: 0,
        sm: 640,
        md: 768,
        lg: 1024,
        xl: 1280,
      },
    },
  });

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      {progress && <TopBarProgress />}
      <StoreProvider>
        <StyledEngineProvider injectFirst>
          <DefaultSeo {...SEO} />
          <QueryClientProvider client={queryClient}>
            <GlobalContext>
              <ThemeProvider theme={theme}>
                <Component {...pageProps} />
                <Toaster
                  position="top-right"
                  toastOptions={{
                    duration: 4000,
                    style: {
                      background: '#363636',
                      color: '#fff',
                    },
                    success: {
                      duration: 3000,
                      style: {
                        background: '#4caf50',
                      },
                    },
                    error: {
                      duration: 5000,
                      style: {
                        background: '#f44336',
                      },
                    },
                  }}
                />
              </ThemeProvider>
            </GlobalContext>
            <ReactQueryDevtools initialIsOpen={false} />
          </QueryClientProvider>
        </StyledEngineProvider>
      </StoreProvider>
    </>
  );
}

export default MyApp;

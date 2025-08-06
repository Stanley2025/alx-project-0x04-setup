import Layout from "@/components/layouts/Layout";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { CountProvider } from "@/context/CountContext"; // Import the provider

export default function App({ Component, pageProps }: AppProps) {
  return (
    // Wrap the Layout with the CountProvider
    <CountProvider>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </CountProvider>
  );
}
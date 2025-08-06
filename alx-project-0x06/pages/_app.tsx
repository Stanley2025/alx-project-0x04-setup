import Layout from "@/components/layouts/Layout";
import store from "@/store/store"; // Import the Redux store
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Provider } from "react-redux"; // Import the Provider

export default function App({ Component, pageProps }: AppProps) {
  return (
    // Wrap the entire app with the Redux Provider
    <Provider store={store}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </Provider>
  );
}
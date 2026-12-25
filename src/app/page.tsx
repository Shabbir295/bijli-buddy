"use client";

import dynamic from "next/dynamic";

const HomeView = dynamic(() => import("../components/HomeView"), {
  ssr: false,
  loading: () => <p>Loading...</p>,
});

export default function Page() {
  return <HomeView />;
}
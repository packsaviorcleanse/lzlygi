// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
"use client";

import dynamic from "next/dynamic";

const Terminal = dynamic(() => import("../components/Terminal"), { ssr: false });

export default function Home() {
  return <Terminal />;
}

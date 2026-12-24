import { Metadata } from "next";
import DownloadClient from "./DownloadClient";
import { buildPageMetadata } from "@/lib/og/buildMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Download Trooper for Mac, or open it on the web",
  description:
    "Get the Trooper app for Mac, or use it in your browser. Windows, iPhone and Android apps are coming soon.",
  canonical: "https://trooper.so/download",
  ogKind: "page",
  ogSlug: "download",
});

export default function DownloadPage() {
  return <DownloadClient />;
}

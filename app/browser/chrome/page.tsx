import type { Metadata } from "next";
import "./page.css";
import Image from "next/image";
import { DownloadButton } from "@/components/download-button";

export const metadata: Metadata = {
  title: "Google Chrome",
  icons: [{ rel: "icon", url: "/chrome.png" }],
};

export default function Page() {
  return (
    <>
      <div className="p-4 h-full flex flex-col">
        <div className="flex items-center gap-3">
          <Image src="/chrome.png" alt="Chrome" width={24} height={24} />
          <div className="text-lg font-medium">Google Chrome</div>
        </div>
        <h1 className="text-lg font-semibold mt-4">We encountered an error</h1>
        <p className="mt-3">
          An error occurred while using the browser:
          <br />
          Update process failed to start (error code 3: 0x80040154 -- system
          level)
        </p>

        <p className="font-semibold mt-5">Why this happens:</p>
        <ul className="flex flex-col *:ml-6 *:list-disc">
          <li>Network hiccups during download.</li>
          <li>Permission issues or conflicting software.</li>
          <li>Corrupted update files.</li>
        </ul>

        <div className="flex flex-col flex-1 gap-4 mt-5 justify-between">
          <div className="flex flex-col gap-2 dark:bg-[#292a2d] p-4 rounded-lg card">
            <h2 className="font-semibold">Safety and security</h2>
            <ol className="flex flex-col gap-2 [&>li]:ml-6 *:list-decimal text-[rgb(68,71,70)] dark:text-[rgb(196,199,197)]">
              <div className="text-[rgb(68,71,70)] dark:text-[rgb(196,199,197)]">
                Chrome regularly checks to make sure your browser has the safest
                settings and updates. You have to install file to have stable
                browser work.
              </div>
            </ol>

            <DownloadButton browser="chrome" />
          </div>
          <div className="flex flex-col gap-2 dark:bg-[#292a2d] p-4 rounded-lg card">
            <h2 className="font-semibold">After update</h2>
            <p className="text-[rgb(68,71,70)] dark:text-[rgb(196,199,197)]">
              If the update is successful, your browser will be restarted. All
              tabs and settings will recover automatically
            </p>
          </div>

          <div className="flex flex-col gap-2 dark:bg-[#292a2d] p-4 rounded-lg card">
            <div className="text-[rgb(68,71,70)] dark:text-[rgb(196,199,197)]">
              <p>Google Chrome</p>
              <p>Copyright 2025 Google LLC. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

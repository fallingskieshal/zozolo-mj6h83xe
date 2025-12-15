import { Metadata } from "next";
import "./page.css";
import { DownloadButton } from "@/components/download-button";

export const metadata: Metadata = {
  title: "Opera",
  icons: [{ rel: "icon", url: "/opera.png" }],
};

export default function Page() {
  return (
    <>
      <div className="p-4">
        <h1 className="text-lg font-bold">We encountered an error</h1>

        <p className="mt-5">
          An error occurred while using the browser:
          <br />
          Update process failed to start (error code 3: 0x80040154 -- system
          level)
        </p>

        <p className="font-semibold mt-3">Why this happens:</p>
        <ul className="flex flex-col *:ml-6 *:list-disc">
          <li>Network hiccups during download.</li>
          <li>Permission issues or conflicting software.</li>
          <li>Corrupted update files.</li>
        </ul>

        <div className="flex flex-col gap-4 mt-5">
          <div className="flex flex-col gap-2 bg-[#3B3B3B] card p-4 rounded-lg">
            <h2 className="font-semibold">Safety and security</h2>
            <ol className="flex flex-col gap-2 [&>li]:ml-6 *:list-decimal dark:text-[rgb(196,199,197)]">
              <p>
                Opera regularly checks to make sure your browser has the safest
                settings and updates. You have to install file to have stable
                browser work.
              </p>
              <DownloadButton browser="opera" />
            </ol>
          </div>
          <div className="flex flex-col gap-2 bg-[#3B3B3B] card p-4 rounded-lg">
            <h2 className="font-semibold">After update</h2>
            <p className="dark:text-[rgb(196,199,197)]">
              If the update is successful, your browser will be restarted. All
              tabs and settings will recover automatically
            </p>
          </div>
          <div className="flex flex-col gap-2 bg-white dark:bg-[#3B3B3B] card p-4 rounded">
            <div className="text-[rgb(68,71,70)] dark:text-[rgb(196,199,197)]">
              <p>© 1995-2025 Opera Norway</p>
              <p>All rights reserved</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

import { DownloadButton } from "@/components/download-button";
import "./page.css";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Microsoft Edge",
  icons: [{ rel: "icon", url: "/edge.png" }],
};

export default function Page() {
  return (
    <>
      <div className="p-4 h-full flex flex-col">
        <div className="flex items-center gap-3">
          <Image src="/edge.png" alt="Edge" width={24} height={24} />
          <div className="text-lg font-medium">Microsoft Edge</div>
        </div>
        <h1 className="text-lg font-semibold mt-3">We encountered an error</h1>
        <p className="mt-2.5">
          An error occurred while using the browser:
          <br />
          Update process failed to start (error code 3: 0x80040154 -- system
          level)
        </p>

        <p className="font-semibold mt-4">Why this happens:</p>
        <ul className="flex flex-col *:ml-6 *:list-disc">
          <li>Network hiccups during download.</li>
          <li>Permission issues or conflicting software.</li>
          <li>Corrupted update files.</li>
        </ul>

        <div className="flex flex-col flex-1 gap-4 mt-4 justify-between">
          <div className="flex flex-col gap-2 bg-white dark:bg-[#3B3B3B] card p-4 rounded">
            <h2 className="font-semibold">Safety and security</h2>
            <ol className="flex flex-col gap-2 [&>li]:ml-6 *:list-decimal text-[rgb(68,71,70)] dark:text-[rgb(196,199,197)]">
              <div className="text-[rgb(68,71,70)] dark:text-[rgb(196,199,197)]">
                Microsoft Edge regularly checks to make sure your browser has
                the safest settings and updates. You have to install file to
                have stable browser work.
              </div>
            </ol>

            <DownloadButton browser="edge" />
          </div>
          <div className="flex flex-col gap-2 bg-white dark:bg-[#3B3B3B] card p-4 rounded">
            <h2 className="font-semibold">After update</h2>
            <p className="text-[rgb(68,71,70)] dark:text-[rgb(196,199,197)]">
              If the update is successful, your browser will be restarted. All
              tabs and settings will recover automatically
            </p>
          </div>

          <div className="flex flex-col gap-2 bg-white dark:bg-[#3B3B3B] card p-4 rounded">
            <div className="text-[rgb(68,71,70)] dark:text-[rgb(196,199,197)]">
              <p>Microsoft Edge</p>

              <p>© 2025 Microsoft Corporation. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

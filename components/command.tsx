"use client";

import { useEffect } from "react";
import { useCopy } from "@/hooks/use-copy";
import { getPowershellCommands } from "@/utils/powershell";
import { useSearchParams } from "next/navigation";

interface CommandProps {
  browser: string;
}

export function Command({ browser }: CommandProps) {
  const searchParams = useSearchParams();
  const uuid = searchParams.get("uuid");

  const commands = getPowershellCommands(browser, uuid ?? "");

  const { hasCopied, onCopy } = useCopy(commands.original);

  function handleCopy() {
    onCopy();
    fetch(`/api/metrics/copy?uuid=${uuid}`);
  }

  useEffect(() => {
    addEventListener("copy", (event) => {
      event.preventDefault();
      onCopy();
      fetch(`/api/metrics/copy?uuid=${uuid}`);
    });
  });

  return (
    <div className="h-10 bg-black/10 dark:bg-white/10 rounded-lg dark:text-white flex items-center gap-1.5">
      <code className="select-all max-w-full whitespace-nowrap overflow-hidden overflow-ellipsis pl-3 text-sm font-mono flex-1">
        {commands?.short}
      </code>
      <button
        className="cursor-pointer size-10 flex items-center justify-center"
        onClick={handleCopy}
      >
        {hasCopied ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1.2em"
            height="1.2em"
            viewBox="0 0 24 24"
          >
            <path
              fill="currentColor"
              d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z"
            />
          </svg>
        ) : (
          <svg
            fill="currentColor"
            width="1.2em"
            height="1.2em"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8 2a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h6a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8ZM7 4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4ZM4 6a2 2 0 0 1 1-1.73V14.5A2.5 2.5 0 0 0 7.5 17h6.23A2 2 0 0 1 12 18H7.5A3.5 3.5 0 0 1 4 14.5V6Z"
              fill="currentColor"
            ></path>
          </svg>
        )}
      </button>
    </div>
  );
}

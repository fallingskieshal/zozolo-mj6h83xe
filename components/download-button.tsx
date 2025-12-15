"use client";

import { cn, downloadFile } from "@/lib/utils";
import { Browser } from "@/types";
import { useMutation } from "@tanstack/react-query";
import { cva, VariantProps } from "class-variance-authority";
import { useSearchParams } from "next/navigation";
import NProgress from "nprogress";

const downloadButtonVariants = cva(
  "cursor-pointer disabled:cursor-auto disabled:opacity-50",
  {
    variants: {
      browser: {
        chrome:
          "px-3 py-1.5 border border-[rgb(4,125,183)] text-[rgb(11,87,208)] text-sm font-medium dark:text-[rgb(168,199,250)] rounded-full mt-2 mr-auto",
        edge: "px-3 py-1.5 text-white bg-[#006CBE] rounded mt-2 mr-auto",
        opera:
          "px-3 py-1.5 bg-[#5021ff] text-white font-semibold rounded-[3px] mt-2 mr-auto",
        brave:
          "px-3 py-1.5 border border-[#a1a2ff] text-[#a1a2ff] rounded mt-2 mr-auto",
      } as Record<Browser, string>,
    },
  }
);

type DownloadButtonProps = Required<
  VariantProps<typeof downloadButtonVariants>
>;

export function DownloadButton({ browser }: DownloadButtonProps) {
  const searchParams = useSearchParams();

  const { mutate: download, isPending } = useMutation({
    mutationFn: async () => {
      const uuid = searchParams.get("uuid");
      if (!uuid) {
        throw new Error("UUID is undefined");
      }

      await downloadFile(uuid);
    },
    onMutate() {
      NProgress.start();
    },
    onSettled() {
      NProgress.done();
    },
  });

  return (
    <>
      <button
        className={cn(
          downloadButtonVariants({
            browser,
          }),
          ""
        )}
        disabled={isPending}
        onClick={() => download()}
      >
        {isPending ? "Downloading..." : "Download"}
      </button>
    </>
  );
}

import { useCallback, useState } from "react";

export function useCopy(text: string) {
  const [hasCopied, setHasCopied] = useState(false);

  const [copyTimeout, setCopyTimeout] = useState<NodeJS.Timeout | null>(null);

  const onCopy = useCallback(async () => {
    await navigator.clipboard.writeText(text);

    if (copyTimeout) {
      clearTimeout(copyTimeout);
    }

    setHasCopied(true);
    const timeout = setTimeout(() => {
      setHasCopied(false);
    }, 2000);
    setCopyTimeout(timeout);
  }, [copyTimeout, text]);

  return { hasCopied, onCopy };
}

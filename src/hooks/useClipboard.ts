import { useState } from 'react';

const useClipboard = () => {
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (error) {
      console.warn('Failed to copy text', error);
    }
  };

  return { isCopied, copy };
};

export default useClipboard;
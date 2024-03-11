"use client";
import { useState } from "react";

import { Dialog } from "@/components/Popover/Dialog";
import Button from "@/components/Button";
import { showError } from "@/components/Popover/Message";

export default function VerifyDialog({
  show,
  verifyWord,
  taskDescribe,
  onClick,
  onClose,
}: {
  show: boolean;
  verifyWord: string | undefined | null;
  taskDescribe: string;
  onClick: () => void;
  onClose: () => void;
}) {
  const [word, setWord] = useState<string>("");
  const verifyCode = async () => {
    if (verifyWord !== word) {
      await new Promise<void>((resolve, reject) => {
        setTimeout(() => {
          showError("Verify failed");
          resolve();
        }, 1000);
      });
    } else {
      await onClick();
    }
  };

  return (
    <Dialog open={show} onClose={onClose}>
      <h2 className="text-center text-white -mt-6 mb-6 font-bold text-xl">
        Verify Task
      </h2>
      <p className="mb-8 text-white/60 text-sm leading-[1.25rem]">
        {taskDescribe
          ? taskDescribe
          : "Watch the YouTube video carefully and locate the secret keyword hidden within the content. Once found, enter the keyword below to complete the verification."}
      </p>
      <input
        className="w-full mb-8 rounded-xl h-12 spin_item outline-none px-4 text-white placeholder:text-white/40 placeholder:text-sm"
        placeholder="Enter the answer"
        value={word}
        onChange={(e) => setWord(e.target.value)}
      />
      <Button
        className="w-full h-12 text-[#0D0C00] mb-4"
        colors="secondary"
        onClick={() => verifyCode()}
        disabled={!word}
      >
        Verify
      </Button>
    </Dialog>
  );
}

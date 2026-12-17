import type { ChangeEvent } from "react";

type ImportImgProps = {
  imageUrl: string | null;
  inputId: string;
  variant: "drop" | "compact";
  onFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

function ImportImg({ imageUrl, inputId, variant, onFileChange }: ImportImgProps) {
  const label = imageUrl ? "Choose a different image" : "Choose an image";
  const className =
    variant === "compact"
      ? "inline-flex justify-center cursor-pointer items-center rounded-md px-3 py-2 border text-m"
      : "flex min-h-40 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-zinc-400 p-4 text-center focus-within:outline-2 focus-within:outline-offset-2 dark:border-zinc-600";

  return (
    <label htmlFor={inputId} className={className}>
      <span>{label}</span>
      <input
        id={inputId}
        type="file"
        accept="image/*"
        onChange={onFileChange}
        className="sr-only"
      />
    </label>
  );
}

export default ImportImg;

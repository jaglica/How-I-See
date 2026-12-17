type ImageEditorProps = {
  imageUrl: string;
};

function ImageEditor({ imageUrl }: ImageEditorProps) {
  return (
    <img
      src={imageUrl}
      alt="Chosen image"
      className="max-h-[70dvh] max-w-full object-contain md:max-h-full"
    />
  );
}

export default ImageEditor;

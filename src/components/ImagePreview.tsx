interface ImagePreviewProps {
  file: File;
  onRemove: (file: File) => void;
  progress?: number;
}

const ImagePreview = ({ file, onRemove, progress }: ImagePreviewProps) => {
  const isUploading = progress !== undefined && progress < 100;

  return (
    <div className="relative w-32 h-32 mb-4 mr-4">
      <img
        src={URL.createObjectURL(file)}
        alt={file.name}
        className="w-full h-full object-cover rounded-lg"
        onLoad={() => URL.revokeObjectURL(file.name)}
      />
      {isUploading && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
          <div className="w-full bg-gray-200 rounded-full h-2.5 mx-2">
            <div
              className="bg-blue-600 h-2.5 rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      )}
      {!isUploading && (
        <button
          onClick={() => onRemove(file)}
          className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center -mt-2 -mr-2 hover:bg-red-600 transition-colors"
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default ImagePreview;

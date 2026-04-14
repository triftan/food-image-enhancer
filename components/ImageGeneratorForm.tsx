import React, { useEffect } from 'react';
import StyleSelector from './StyleSelector';
import type { ImageStyle } from '../types';

interface ImageGeneratorFormProps {
  selectedStyle: ImageStyle;
  setSelectedStyle: (style: ImageStyle) => void;
  isLoading: boolean;
  onSubmit: () => void;
  onImageUpload: (file: File) => void;
  uploadedImagePreview: string | null;
  hasUploadedImage: boolean;
}

const ImageGeneratorForm: React.FC<ImageGeneratorFormProps> = ({
  selectedStyle,
  setSelectedStyle,
  isLoading,
  onSubmit,
  onImageUpload,
  uploadedImagePreview,
  hasUploadedImage
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageUpload(e.target.files[0]);
    }
  };
  
  useEffect(() => {
    const handlePaste = (event: ClipboardEvent) => {
      const items = event.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.kind === 'file' && item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            onImageUpload(file);
            event.preventDefault(); // Prevent default paste behavior
            break; // We only need the first image
          }
        }
      }
    };

    window.addEventListener('paste', handlePaste);

    return () => {
      window.removeEventListener('paste', handlePaste);
    };
  }, [onImageUpload]);


  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          1. Upload Your Food Photo
        </label>
        <div className="mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
          <div className="space-y-1 text-center">
            {uploadedImagePreview ? (
              <img src={uploadedImagePreview} alt="Uploaded preview" className="mx-auto h-40 w-auto rounded-md object-cover" />
            ) : (
              <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
            <div className="flex text-sm text-gray-600 justify-center">
              <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-primary-dark focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary">
                <span>{uploadedImagePreview ? 'Change photo' : 'Choose a file'}</span>
                <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
              </label>
              {!uploadedImagePreview && <p className="pl-1">, drag &amp; drop, or paste</p>}
            </div>
            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          2. Choose a Style
        </label>
        <StyleSelector selectedStyle={selectedStyle} onSelectStyle={setSelectedStyle} />
      </div>

      <button
        type="submit"
        disabled={isLoading || !hasUploadedImage}
        className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Enhancing...
          </>
        ) : (
          'Enhance Image'
        )}
      </button>
    </form>
  );
};

export default ImageGeneratorForm;
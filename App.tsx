import React, { useState, useCallback } from 'react';
import { applyStyleToImage, editImageWithPrompt } from './services/geminiService';
import Header from './components/Header';
import ImageGeneratorForm from './components/ImageGeneratorForm';
import ImageDisplay from './components/ImageDisplay';
import Footer from './components/Footer';
import { IMAGE_STYLES } from './constants';
import { ImageStyle } from './types';

// Helper to convert file to base64
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      // result is "data:image/jpeg;base64,LzlqLzRBQ...". We need to strip the prefix.
      const base64String = (reader.result as string).split(',')[1];
      resolve(base64String);
    };
    reader.onerror = error => reject(error);
  });
};


const App: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<ImageStyle>(IMAGE_STYLES[0]);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [editPrompt, setEditPrompt] = useState<string>('');
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const handleImageUpload = useCallback((file: File) => {
    setUploadedImage(file);
    // Create a URL for preview
    if (uploadedImagePreview) {
      URL.revokeObjectURL(uploadedImagePreview);
    }
    setUploadedImagePreview(URL.createObjectURL(file));
    setGeneratedImage(null); // Clear previous result when a new image is uploaded
    setError(null);
  }, [uploadedImagePreview]);

  const handleEnhanceImage = useCallback(async () => {
    if (!uploadedImage || !selectedStyle) {
      setError('Please upload an image and select a style.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const imageB64 = await fileToBase64(uploadedImage);
      const enhancedImageB64 = await applyStyleToImage(imageB64, selectedStyle.promptFragment);
      setGeneratedImage(enhancedImageB64);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [uploadedImage, selectedStyle]);

  const handleEditImage = useCallback(async () => {
    if (!generatedImage || !editPrompt.trim()) {
      return;
    }

    setIsEditing(true);
    setError(null);

    try {
      const editedImageB64 = await editImageWithPrompt(generatedImage, editPrompt);
      setGeneratedImage(editedImageB64);
      setEditPrompt(''); // Clear input after successful edit
    } catch (err) {
      console.error("Error during image edit:", err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during editing.');
    } finally {
      setIsEditing(false);
    }
  }, [generatedImage, editPrompt]);


  return (
    <div className="min-h-screen bg-gray-50 text-secondary flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <ImageGeneratorForm
            selectedStyle={selectedStyle}
            setSelectedStyle={setSelectedStyle}
            isLoading={isLoading}
            onSubmit={handleEnhanceImage}
            onImageUpload={handleImageUpload}
            uploadedImagePreview={uploadedImagePreview}
            hasUploadedImage={!!uploadedImage}
          />
          <ImageDisplay
            generatedImage={generatedImage}
            isLoading={isLoading}
            error={error}
            editPrompt={editPrompt}
            setEditPrompt={setEditPrompt}
            onEditSubmit={handleEditImage}
            isEditing={isEditing}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
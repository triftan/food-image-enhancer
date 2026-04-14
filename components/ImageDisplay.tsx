import React from 'react';
import LoadingSpinner from './LoadingSpinner';

interface ImageDisplayProps {
  generatedImage: string | null;
  isLoading: boolean;
  error: string | null;
  editPrompt: string;
  setEditPrompt: (prompt: string) => void;
  onEditSubmit: () => void;
  isEditing: boolean;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({
  generatedImage,
  isLoading,
  error,
  editPrompt,
  setEditPrompt,
  onEditSubmit,
  isEditing,
}) => {
  const Placeholder = () => (
    <div className="flex flex-col items-center justify-center text-center text-gray-500 p-8">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      <h3 className="font-semibold text-lg">Your enhanced image will appear here</h3>
      <p className="text-sm">Upload a photo and choose a style to begin!</p>
    </div>
  );

  const downloadImage = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = `data:image/jpeg;base64,${generatedImage}`;
    link.download = `enhanced-food-photo.jpeg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onEditSubmit();
  };

  return (
    <div className="sticky top-8">
      <div className="bg-white p-4 rounded-xl shadow-md aspect-[4/3] flex items-center justify-center">
        {isLoading && <LoadingSpinner />}
        {error && !isLoading && (
          <div className="text-center text-red-600 p-4">
            <p className="font-semibold">Oops! Something went wrong.</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        )}
        {!isLoading && !error && !generatedImage && <Placeholder />}
        {generatedImage && !isLoading && !error && (
          <div className="w-full h-full relative group">
            <img
              src={`data:image/jpeg;base64,${generatedImage}`}
              alt={`Enhanced food photography`}
              className="w-full h-full object-cover rounded-lg"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center rounded-lg">
              <button
                onClick={downloadImage}
                className="opacity-0 group-hover:opacity-100 transform group-hover:scale-100 scale-90 transition-all duration-300 bg-white text-secondary font-semibold py-2 px-4 rounded-lg shadow-lg flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download
              </button>
            </div>
          </div>
        )}
      </div>

      {generatedImage && !isLoading && (
        <div className="mt-4">
          <form onSubmit={handleEditSubmit} className="bg-white p-4 rounded-xl shadow-md space-y-3">
            <div>
              <label htmlFor="edit-prompt" className="block text-sm font-medium text-gray-700">
                3. Edit with AI (Optional)
              </label>
              <p className="text-xs text-gray-500 mt-1">
                Tell the AI what to change. Try "add a lime wedge" or "make the lighting brighter".
              </p>
            </div>
            <div className="flex items-center gap-2">
              <input
                id="edit-prompt"
                type="text"
                value={editPrompt}
                onChange={(e) => setEditPrompt(e.target.value)}
                placeholder="Type your edit instruction here..."
                disabled={isEditing}
                className="flex-grow block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm disabled:bg-gray-100"
              />
              <button
                type="submit"
                disabled={isEditing || !editPrompt.trim()}
                className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:bg-gray-400 disabled:cursor-not-allowed w-36"
              >
                {isEditing ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Applying...</span>
                  </>
                ) : (
                  <span>Apply Edit</span>
                )}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ImageDisplay;
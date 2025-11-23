import React, { useState } from 'react';
import { PhotoUploader } from './components/PhotoUploader';
import { PhotoEditor } from './components/PhotoEditor';
import { Result } from './components/Result';
import { AppState, BackgroundColor, PhotoSize } from './types';
import { changeBackground } from './services/geminiService';
import { cropAndResizeImage } from './utils/imageUtils';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    step: 'upload',
    isLoading: false,
    error: null,
  });
  const [originalImage, setOriginalImage] = useState<string>('');
  const [finalImage, setFinalImage] = useState<string>('');

  const handleUpload = (base64: string) => {
    setOriginalImage(base64);
    setState(prev => ({ ...prev, step: 'editor', error: null }));
  };

  const handleProcess = async (color: BackgroundColor, size: PhotoSize) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    try {
      // 1. Call Gemini to remove/replace background
      // Note: This takes a few seconds
      const bgRemovedImage = await changeBackground(originalImage, color);

      // 2. Crop and Resize to specific ID photo dimensions locally
      const final = await cropAndResizeImage(bgRemovedImage, size);

      setFinalImage(final);
      setState(prev => ({ ...prev, step: 'result', isLoading: false }));
    } catch (error) {
      console.error(error);
      setState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: '图片处理失败，请检查网络设置(Gemini API)或重试。' 
      }));
    }
  };

  const handleReset = () => {
    setOriginalImage('');
    setFinalImage('');
    setState({ step: 'upload', isLoading: false, error: null });
  };

  const handleBackToUpload = () => {
    setOriginalImage('');
    setState(prev => ({ ...prev, step: 'upload' }));
  };

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-md mx-auto flex flex-col">
      <header className="mb-8 pt-4 text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-white drop-shadow-md tracking-wide">
          PM照相馆
        </h1>
        <p className="text-white/80 text-sm mt-1">
          智能证件照制作工具
        </p>
      </header>

      <main className="flex-1 relative">
        {state.error && (
           <div className="mb-4 p-3 bg-red-500/80 backdrop-blur-md text-white rounded-xl text-sm shadow-lg border border-red-400/50 animate-pulse">
             {state.error}
           </div>
        )}

        {state.step === 'upload' && (
          <PhotoUploader onUpload={handleUpload} />
        )}

        {state.step === 'editor' && (
          <PhotoEditor 
            originalImage={originalImage} 
            onProcess={handleProcess} 
            onBack={handleBackToUpload}
            isProcessing={state.isLoading}
          />
        )}

        {state.step === 'result' && (
          <Result 
            imageUrl={finalImage} 
            onReset={handleReset} 
          />
        )}
      </main>

      <footer className="mt-8 py-4 text-center text-white/50 text-xs">
        <p>© 2024 PM照相馆证件照工具</p>
        <p className="scale-90 opacity-70">Powered by Gemini 2.5</p>
      </footer>
    </div>
  );
};

export default App;

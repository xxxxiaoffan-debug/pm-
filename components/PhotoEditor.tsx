import React, { useState, useEffect } from 'react';
import { GlassCard } from './GlassCard';
import { Button } from './Button';
import { BackgroundColor, PhotoSize } from '../types';

interface PhotoEditorProps {
  originalImage: string;
  onProcess: (color: BackgroundColor, size: PhotoSize) => void;
  onBack: () => void;
  isProcessing: boolean;
}

export const PhotoEditor: React.FC<PhotoEditorProps> = ({ 
  originalImage, 
  onProcess, 
  onBack,
  isProcessing 
}) => {
  const [selectedColor, setSelectedColor] = useState<BackgroundColor>(BackgroundColor.BLUE);
  const [selectedSize, setSelectedSize] = useState<PhotoSize>(PhotoSize.ONE_INCH);

  // Preview URL logic (just showing original for now until processed)
  // In a more complex app, we might apply a CSS filter to preview color roughly.
  
  const colorOptions = [
    { color: BackgroundColor.WHITE, label: '白底', border: 'border-gray-200' },
    { color: BackgroundColor.BLUE, label: '蓝底', border: 'border-blue-500' },
    { color: BackgroundColor.RED, label: '红底', border: 'border-red-500' },
    { color: BackgroundColor.GREY, label: '灰底', border: 'border-gray-400' },
  ];

  const sizeOptions = [
    { size: PhotoSize.ONE_INCH, label: '1寸', desc: '25mm x 35mm' },
    { size: PhotoSize.TWO_INCH, label: '2寸', desc: '33mm x 48mm' },
  ];

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Preview Area */}
      <GlassCard className="flex flex-col items-center p-4">
        <div className="relative w-48 h-64 rounded-lg overflow-hidden shadow-inner bg-gray-100">
            {/* We show the original image here. The effect isn't applied yet. */}
            <img 
              src={originalImage} 
              alt="Preview" 
              className="w-full h-full object-cover"
            />
            {/* Simulated overlay to hint at selection - purely UI feedback */}
            <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs text-center py-1 backdrop-blur-sm">
               预览
            </div>
        </div>
      </GlassCard>

      {/* Controls */}
      <GlassCard className="space-y-6">
        {/* Color Selection */}
        <div>
          <h3 className="text-sm font-bold text-gray-700 mb-3">选择背景颜色</h3>
          <div className="flex justify-between gap-2">
            {colorOptions.map((opt) => (
              <button
                key={opt.color}
                onClick={() => setSelectedColor(opt.color)}
                className={`flex flex-col items-center space-y-1 p-2 rounded-xl transition-all ${
                  selectedColor === opt.color ? 'bg-white/40 scale-105 ring-2 ring-blue-400/50' : 'hover:bg-white/20'
                }`}
              >
                <div 
                  className={`w-8 h-8 rounded-full shadow-sm ${opt.border} border-2`} 
                  style={{ backgroundColor: opt.color }}
                />
                <span className="text-xs text-gray-600">{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Size Selection */}
        <div>
          <h3 className="text-sm font-bold text-gray-700 mb-3">选择尺寸</h3>
          <div className="grid grid-cols-2 gap-3">
            {sizeOptions.map((opt) => (
              <button
                key={opt.size}
                onClick={() => setSelectedSize(opt.size)}
                className={`text-left p-3 rounded-xl border transition-all ${
                  selectedSize === opt.size 
                    ? 'bg-blue-500/10 border-blue-500 text-blue-700' 
                    : 'bg-white/30 border-transparent text-gray-600 hover:bg-white/40'
                }`}
              >
                <div className="font-bold">{opt.label}</div>
                <div className="text-xs opacity-70">{opt.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <Button variant="secondary" onClick={onBack} disabled={isProcessing}>
          重新上传
        </Button>
        <Button 
          variant="primary" 
          fullWidth 
          onClick={() => onProcess(selectedColor, selectedSize)}
          disabled={isProcessing}
        >
          {isProcessing ? (
             <span className="flex items-center justify-center gap-2">
               <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
               </svg>
               AI生成中...
             </span>
          ) : '开始制作'}
        </Button>
      </div>
      <p className="text-xs text-center text-gray-500/80 px-4">
        AI生成可能需要几秒钟，请耐心等待。
      </p>
    </div>
  );
};

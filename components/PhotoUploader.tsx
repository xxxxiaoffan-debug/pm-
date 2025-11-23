import React, { useRef } from 'react';
import { GlassCard } from './GlassCard';
import { Button } from './Button';
import { fileToBase64 } from '../utils/imageUtils';

interface PhotoUploaderProps {
  onUpload: (base64: string) => void;
}

export const PhotoUploader: React.FC<PhotoUploaderProps> = ({ onUpload }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        // Simple validation
        if (!file.type.startsWith('image/')) {
          alert('请上传图片文件');
          return;
        }
        const base64 = await fileToBase64(file);
        onUpload(base64);
      } catch (err) {
        console.error("File reading error", err);
        alert("读取图片失败，请重试");
      }
    }
  };

  return (
    <GlassCard className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-6 animate-fade-in">
      <div className="w-24 h-24 bg-white/30 rounded-full flex items-center justify-center mb-4 animate-bounce-slow">
        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </div>
      
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">上传照片</h2>
        <p className="text-gray-600 text-sm px-4">
          请上传正面、五官清晰的照片<br/>建议使用纯色背景以获得最佳效果
        </p>
      </div>

      <input 
        type="file" 
        ref={inputRef} 
        accept="image/*" 
        className="hidden" 
        onChange={handleFileChange}
      />
      
      <Button onClick={() => inputRef.current?.click()} fullWidth>
        选择相册图片
      </Button>
      
      <p className="text-xs text-gray-500 mt-4">
        支持 JPG, PNG 格式
      </p>
    </GlassCard>
  );
};

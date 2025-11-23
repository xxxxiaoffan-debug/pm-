import React from 'react';
import { GlassCard } from './GlassCard';
import { Button } from './Button';
import { downloadImage } from '../utils/imageUtils';

interface ResultProps {
  imageUrl: string;
  onReset: () => void;
}

export const Result: React.FC<ResultProps> = ({ imageUrl, onReset }) => {
  const handleSave = () => {
    downloadImage(imageUrl, `IDPhoto_${Date.now()}.jpg`);
  };

  return (
    <div className="space-y-6 animate-fade-in">
       <GlassCard className="flex flex-col items-center p-6">
         <h2 className="text-xl font-bold text-gray-800 mb-4">制作完成</h2>
         <div className="p-2 bg-white rounded-lg shadow-lg mb-6">
           <img 
            src={imageUrl} 
            alt="Final Result" 
            className="max-w-full h-auto max-h-[400px] object-contain rounded-sm"
           />
         </div>
         <div className="flex flex-col gap-3 w-full">
            <Button variant="primary" onClick={handleSave} fullWidth>
              保存到相册 (长按亦可)
            </Button>
            <Button variant="secondary" onClick={onReset} fullWidth>
              制作下一张
            </Button>
         </div>
       </GlassCard>
       
       <div className="text-center text-xs text-gray-600 px-6">
         <p>若在微信小程序中无法直接下载，请长按图片选择"保存图片"。</p>
       </div>
    </div>
  );
};

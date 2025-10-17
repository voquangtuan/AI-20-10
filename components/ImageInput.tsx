
import React, { useState, useCallback } from 'react';
import { Icon } from './Icon';

interface ImageInputProps {
    label: string;
    onFileChange: (file: File | null) => void;
    helpText?: string;
}

export const ImageInput: React.FC<ImageInputProps> = ({ label, onFileChange, helpText }) => {
    const [preview, setPreview] = useState<string | null>(null);
    const [fileName, setFileName] = useState<string>('');

    const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
                alert('Chỉ chấp nhận file ảnh (JPEG, PNG, WEBP).');
                return;
            }
            setFileName(file.name);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
            onFileChange(file);
        } else {
            setPreview(null);
            setFileName('');
            onFileChange(null);
        }
    }, [onFileChange]);

    return (
        <div>
            <label className="block text-sm font-medium text-text/80 mb-2">{label}</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-accent/50 border-dashed rounded-2xl bg-background/50">
                <div className="space-y-1 text-center w-full">
                    {preview ? (
                        <div className="relative group w-full max-w-xs mx-auto">
                            <img src={preview} alt="Xem trước" className="mx-auto h-40 w-auto rounded-lg object-cover" />
                             <label htmlFor="face_source" className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-white font-bold rounded-lg">
                                Đổi ảnh khác
                            </label>
                        </div>
                    ) : (
                         <Icon name="upload" className="mx-auto h-12 w-12 text-accent/70" />
                    )}
                    <div className="flex text-sm text-text/60 justify-center">
                        <label htmlFor="face_source" className="relative cursor-pointer bg-cardBg rounded-md font-medium text-accent hover:text-yellow-400 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-accent/50 p-1">
                            <span>Tải ảnh lên</span>
                            <input id="face_source" name="face_source" type="file" className="sr-only" accept="image/jpeg,image/png,image/webp" onChange={handleFileChange} />
                        </label>
                        <p className="pl-1">hoặc kéo và thả</p>
                    </div>
                    {fileName ? (
                         <p className="text-xs text-text/70">{fileName}</p>
                    ) : (
                         <p className="text-xs text-text/50">PNG, JPG, WEBP</p>
                    )}
                </div>
            </div>
            {helpText && <p className="mt-2 text-xs text-text/60">{helpText}</p>}
        </div>
    );
};

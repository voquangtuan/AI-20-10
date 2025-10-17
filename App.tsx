
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Controls } from './components/Controls';
import { ResultDisplay } from './components/ResultDisplay';
import { generateStyledImage } from './services/geminiService';
import { styleOptions } from './constants';

const App: React.FC = () => {
    const [faceImage, setFaceImage] = useState<File | null>(null);
    const [styleId, setStyleId] = useState<string>('01');
    const [aspectRatio, setAspectRatio] = useState<string>('9:16');
    const [customPrompt, setCustomPrompt] = useState<string>('');
    
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = useCallback(async () => {
        if (!faceImage) {
            setError('Vui lòng tải lên ảnh khuôn mặt của bạn.');
            return;
        }

        setIsLoading(true);
        setError(null);
        setGeneratedImage(null);

        try {
            let prompt: string;
            if (styleId === '26') { // 'PROMPT TÙY CHỈNH'
                if (!customPrompt.trim()) {
                    setError('Vui lòng nhập mô tả cho phong cách tùy chỉnh.');
                    setIsLoading(false);
                    return;
                }
                prompt = customPrompt;
            } else {
                const selectedStyle = styleOptions.find(opt => opt.value === styleId);
                prompt = selectedStyle ? selectedStyle.label.substring(4) : ''; // Remove "XX. "
            }

            const result = await generateStyledImage(faceImage, prompt, aspectRatio);
            setGeneratedImage(result);

        } catch (e: unknown) {
            console.error(e);
            setError(e instanceof Error ? `Đã xảy ra lỗi: ${e.message}` : 'Đã xảy ra lỗi không xác định. Vui lòng thử lại.');
        } finally {
            setIsLoading(false);
        }
    }, [faceImage, styleId, aspectRatio, customPrompt]);

    const isGenerateDisabled = !faceImage || isLoading;

    return (
        <div className="min-h-screen bg-background text-text font-sans p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto flex flex-col gap-8">
                <Header />
                <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="flex flex-col gap-8">
                        <Controls
                            onFaceImageChange={setFaceImage}
                            styleId={styleId}
                            onStyleIdChange={setStyleId}
                            aspectRatio={aspectRatio}
                            onAspectRatioChange={setAspectRatio}
                            customPrompt={customPrompt}
                            onCustomPromptChange={setCustomPrompt}
                        />
                        <div className="bg-cardBg border-2 border-accent/50 rounded-2xl shadow-2xl shadow-accent/10 p-6">
                            <h2 className="text-xl font-bold text-accent mb-4">TẠO ẢNH CỦA BẠN</h2>
                            <button
                                onClick={handleGenerate}
                                disabled={isGenerateDisabled}
                                className="w-full bg-accent text-background font-bold py-4 px-6 rounded-xl text-lg hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 disabled:bg-gray-500 disabled:cursor-not-allowed disabled:scale-100 flex items-center justify-center gap-3"
                            >
                                {isLoading ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5 text-background" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Đang xử lý...
                                    </>
                                ) : (
                                    'BẮT ĐẦU TẠO ẢNH'
                                )}
                            </button>
                        </div>
                    </div>
                    
                    <ResultDisplay
                        isLoading={isLoading}
                        error={error}
                        generatedImage={generatedImage}
                    />
                </main>
            </div>
        </div>
    );
};

export default App;

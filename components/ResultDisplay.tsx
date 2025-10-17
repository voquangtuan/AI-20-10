
import React from 'react';
import { Icon } from './Icon';

interface ResultDisplayProps {
    isLoading: boolean;
    error: string | null;
    generatedImage: string | null;
}

const LoadingState: React.FC = () => (
    <div className="text-center flex flex-col items-center justify-center h-full">
        <svg className="animate-spin h-12 w-12 text-accent mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="text-xl font-semibold text-accent">AI đang vẽ, vui lòng chờ...</p>
        <p className="text-text/70 mt-2">Quá trình này có thể mất vài phút.</p>
    </div>
);

const ErrorState: React.FC<{ message: string }> = ({ message }) => (
    <div className="text-center flex flex-col items-center justify-center h-full bg-red-900/20 border-2 border-red-500 rounded-2xl p-4">
        <Icon name="error" className="h-12 w-12 text-red-400 mb-4" />
        <p className="text-xl font-semibold text-red-400">Oops! Có lỗi xảy ra</p>
        <p className="text-red-300/80 mt-2">{message}</p>
    </div>
);

const InitialState: React.FC = () => (
    <div className="text-center flex flex-col items-center justify-center h-full">
        <Icon name="image" className="h-24 w-24 text-accent/20 mb-4" />
        <p className="text-xl font-semibold text-text/50">Kết quả của bạn sẽ xuất hiện ở đây</p>
        <p className="text-text/40 mt-2">Điền thông tin và nhấn nút để bắt đầu.</p>
    </div>
);

const SuccessState: React.FC<{ imageUrl: string }> = ({ imageUrl }) => (
     <div className="flex flex-col gap-4 items-center">
        <img src={imageUrl} alt="Generated result" className="rounded-2xl w-full object-contain" />
        <a 
            href={imageUrl} 
            download={`hong-nguyen-ai-${Date.now()}.png`}
            className="w-full max-w-sm bg-accent text-background font-bold py-3 px-6 rounded-xl text-lg hover:bg-yellow-400 transition-all duration-300 flex items-center justify-center gap-3"
        >
            <Icon name="download" className="w-6 h-6" />
            Tải ảnh xuống
        </a>
    </div>
);

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ isLoading, error, generatedImage }) => {
    return (
        <div className="bg-cardBg border-2 border-accent/50 rounded-2xl shadow-2xl shadow-accent/10 p-4 min-h-[400px] lg:min-h-0 flex items-center justify-center">
            <div className="w-full h-full">
                {isLoading ? <LoadingState /> :
                 error ? <ErrorState message={error} /> :
                 generatedImage ? <SuccessState imageUrl={generatedImage} /> :
                 <InitialState />
                }
            </div>
        </div>
    );
};

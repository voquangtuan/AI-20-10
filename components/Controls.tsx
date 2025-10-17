
import React from 'react';
import { ImageInput } from './ImageInput';
import { SelectInput } from './SelectInput';
import { TextAreaInput } from './TextAreaInput';
import { styleOptions, aspectOptions, resolutionOptions } from '../constants';

interface ControlsProps {
    onFaceImageChange: (file: File | null) => void;
    styleId: string;
    onStyleIdChange: (value: string) => void;
    aspectRatio: string;
    onAspectRatioChange: (value: string) => void;
    customPrompt: string;
    onCustomPromptChange: (value: string) => void;
}

export const Controls: React.FC<ControlsProps> = ({
    onFaceImageChange,
    styleId,
    onStyleIdChange,
    aspectRatio,
    onAspectRatioChange,
    customPrompt,
    onCustomPromptChange
}) => {
    return (
        <div className="bg-cardBg border-2 border-accent/50 rounded-2xl shadow-2xl shadow-accent/10 p-6">
            <h2 className="text-xl font-bold text-accent mb-6">Thiết lập</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                    <ImageInput
                        label="Tải ảnh khuôn mặt (BẮT BUỘC – giữ nguyên gương mặt)"
                        onFileChange={onFaceImageChange}
                        helpText="Ảnh rõ nét, chính diện/3-4; không che mặt. App sẽ GIỮ NGUYÊN danh tính khuôn mặt."
                    />
                </div>

                <SelectInput
                    label="Chọn phong cách (Doanh nhân nữ đẳng cấp – chọn là chạy)"
                    value={styleId}
                    onChange={(e) => onStyleIdChange(e.target.value)}
                    options={styleOptions}
                />
                
                <SelectInput
                    label="Kích thước khung hình"
                    value={aspectRatio}
                    onChange={(e) => onAspectRatioChange(e.target.value)}
                    options={aspectOptions}
                />
                
                <SelectInput
                    label="Độ phân giải (cố định xuất 8K)"
                    value="8K"
                    onChange={() => {}} // No-op
                    options={resolutionOptions}
                    disabled={true}
                />

                {styleId === '26' && (
                    <div className="md:col-span-2">
                         <TextAreaInput
                            label="Mô tả phong cách tùy chỉnh của bạn"
                            value={customPrompt}
                            onChange={(e) => onCustomPromptChange(e.target.value)}
                            placeholder="Ví dụ: Nữ CEO quyền lực trong văn phòng penthouse, nhìn ra thành phố về đêm, mặc vest đen..."
                         />
                    </div>
                )}
            </div>
        </div>
    );
};

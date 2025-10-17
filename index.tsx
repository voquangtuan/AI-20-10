import { GoogleGenAI, Modality } from "@google/genai";

// --- Constants ---
const styleOptions = [
    { value: "01", label: "01. Áo dài trắng – nền be sang, ánh sáng ấm sáng, nụ cười rạng rỡ, bó hoa hồng lớn" },
    { value: "02", label: "02. Váy lụa satin hồng pastel – phòng tiệc ánh đèn vàng, bokeh nhẹ" },
    { value: "03", label: "03. Áo dài đỏ – sảnh khách sạn 5*, flare mềm, cầm hoa lan" },
    { value: "04", label: "04. Vest ton-sur-ton kem – bàn tiệc tối giản, ánh sáng cửa sổ, tự tin" },
    { value: "05", label: "05. Váy dài xanh lam – công viên buổi sáng, nắng nhẹ, hoa baby" },
    { value: "06", label: "06. Áo dài lụa be – du thuyền sang trọng, gió nhẹ, cười tươi" },
    { value: "07", label: "07. Váy trắng tối giản – hành lang marble, ánh đèn mềm, bó cúc" },
    { value: "08", label: "08. Áo dài hồng phấn – ban công thành phố, golden hour, bokeh xa" },
    { value: "09", label: "09. Váy satin be – phòng họp cao cấp, ghế da nâu, pose ngồi" },
    { value: "10", label: "10. Áo dài xanh pastel – vườn hoa sáng sớm, sương nhẹ, dịu dàng" },
    { value: "11", label: "11. Váy dạ hội trắng – sảnh crystal, đèn chùm, rạng ngời" },
    { value: "12", label: "12. Áo dài lụa ngọc trai – bậc thang đá, bóng đổ mềm, lan trắng" },
    { value: "13", label: "13. Váy lụa be – biển chiều, hoàng hôn vàng, bó hồng pastel" },
    { value: "14", label: "14. Áo dài xanh lam – hành lang kính, ánh sáng tự nhiên" },
    { value: "15", label: "15. Vest nữ hiện đại – backdrop vải be, ánh studio mềm, lãnh đạo" },
    { value: "16", label: "16. Áo dài trắng ren – vườn cúc vàng, flare dịu, hạnh phúc" },
    { value: "17", label: "17. Váy satin hồng – lounge, sofa nhung, bokeh vàng ấm" },
    { value: "18", label: "18. Áo dài kem – ban công du thuyền, highlight viền tóc" },
    { value: "19", label: "19. Váy dài trắng – hành lang boutique, downlight mềm, baby" },
    { value: "20", label: "20. Áo dài xanh pastel – cổng vòm đá, rim light nhẹ" },
    { value: "21", label: "21. Váy lụa be – tiền sảnh khách sạn, thảm đỏ, tao nhã" },
    { value: "22", label: "22. Áo dài hồng pastel – bờ biển, nắng cuối ngày, cười tươi" },
    { value: "23", label: "23. Váy satin trắng – bàn tiệc hoa, ánh nến, bokeh tròn" },
    { value: "24", label: "24. Áo dài be tay bồng – vườn hồng cổ, ánh sáng tán lá" },
    { value: "25", label: "25. Váy xanh lam – cầu cảng du thuyền, flare mềm, lan tím" },
    { value: "26", label: "26. PROMPT TÙY CHỈNH (nhập bên dưới)" }
];

const aspectOptions = [
    { value: "1:1", label: "1:1 (vuông)" },
    { value: "4:5", label: "4:5 (dọc)" },
    { value: "9:16", label: "9:16 (story/reels)" },
    { value: "16:9", label: "16:9 (ngang)" }
];

// --- State ---
let faceImageFile: File | null = null;
let isLoading = false;

// --- DOM Elements ---
// FIX: Cast DOM elements to their specific types to avoid TypeScript errors with properties like .value, .src, .disabled, etc.
const imageInputElement = document.getElementById('face_source') as HTMLInputElement;
const imageInputInitial = document.getElementById('image-input-initial');
const imageInputPreviewContainer = document.getElementById('image-input-preview-container');
const imagePreview = document.getElementById('image-preview') as HTMLImageElement;
const imageFilename = document.getElementById('image-filename');

const styleSelect = document.getElementById('style-select') as HTMLSelectElement;
const aspectRatioSelect = document.getElementById('aspect-ratio-select') as HTMLSelectElement;
const customPromptContainer = document.getElementById('custom-prompt-container');
const customPromptTextarea = document.getElementById('custom-prompt-textarea') as HTMLTextAreaElement;

const generateButton = document.getElementById('generate-button') as HTMLButtonElement;

const resultInitial = document.getElementById('result-initial');
const resultLoading = document.getElementById('result-loading');
const resultError = document.getElementById('result-error');
const errorMessage = document.getElementById('error-message');
const resultSuccess = document.getElementById('result-success');
const generatedImage = document.getElementById('generated-image') as HTMLImageElement;
const downloadLink = document.getElementById('download-link') as HTMLAnchorElement;

// --- Functions ---

const fileToGenerativePart = (file: File) => {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve({
            inlineData: {
                // FIX: Cast reader.result to string before calling split, as it can also be an ArrayBuffer.
                data: (reader.result as string).split(',')[1],
                mimeType: file.type
            },
        });
        reader.readAsDataURL(file);
    });
};

const generateStyledImage = async (faceImageFile: File, stylePrompt: string, aspectRatio: string) => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable is not set.");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const faceImagePart = await fileToGenerativePart(faceImageFile);

    const fullPrompt = `Photorealistic, 8K professional portrait of a Vietnamese businesswoman with the exact face, features, and identity from the provided image.
    The style is: "${stylePrompt}".
    The image must have a ${aspectRatio} aspect ratio.
    Ensure the final image is extremely high quality, detailed, and matches the described aesthetic precisely, while perfectly preserving the person's facial identity.
    `;

    const textPart = { text: fullPrompt };

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [
                    faceImagePart,
                    textPart
                ]
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64ImageBytes = part.inlineData.data;
                return `data:image/png;base64,${base64ImageBytes}`;
            }
        }
        throw new Error("No image was generated in the response.");

    } catch (error) {
        console.error("Gemini API call failed:", error);
        throw new Error("Failed to generate image. Please check the console for more details.");
    }
};

const updateGenerateButtonState = () => {
    generateButton.disabled = !faceImageFile || isLoading;
};

const showResultState = (state: HTMLElement) => {
    resultInitial.classList.add('hidden');
    resultLoading.classList.add('hidden');
    resultError.classList.add('hidden');
    resultSuccess.classList.add('hidden');
    if (state) state.classList.remove('hidden');
};

const handleGenerateClick = async () => {
    if (!faceImageFile) {
        showResultState(resultError);
        errorMessage.textContent = 'Vui lòng tải lên ảnh khuôn mặt của bạn.';
        return;
    }

    isLoading = true;
    updateGenerateButtonState();
    showResultState(resultLoading);
    generateButton.innerHTML = `
        <svg class="animate-spin h-5 w-5 text-background" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Đang xử lý...
    `;

    try {
        const styleId = styleSelect.value;
        const aspectRatio = aspectRatioSelect.value;
        const customPrompt = customPromptTextarea.value;
        let prompt;

        if (styleId === '26') {
            if (!customPrompt.trim()) {
                throw new Error('Vui lòng nhập mô tả cho phong cách tùy chỉnh.');
            }
            prompt = customPrompt;
        } else {
            const selectedStyle = styleOptions.find(opt => opt.value === styleId);
            prompt = selectedStyle ? selectedStyle.label.substring(4) : '';
        }

        const result = await generateStyledImage(faceImageFile, prompt, aspectRatio);
        
        generatedImage.src = result;
        downloadLink.href = result;
        downloadLink.download = `hong-nguyen-ai-${Date.now()}.png`;
        showResultState(resultSuccess);

    } catch (e) {
        console.error(e);
        errorMessage.textContent = e instanceof Error ? `Đã xảy ra lỗi: ${e.message}` : 'Đã xảy ra lỗi không xác định. Vui lòng thử lại.';
        showResultState(resultError);
    } finally {
        isLoading = false;
        updateGenerateButtonState();
        generateButton.innerHTML = 'BẮT ĐẦU TẠO ẢNH';
    }
};


// --- Event Listeners and Initialization ---

// Populate select options
styleOptions.forEach(opt => {
    const option = document.createElement('option');
    option.value = opt.value;
    option.textContent = opt.label;
    option.className = "bg-background text-text";
    styleSelect.appendChild(option);
});
styleSelect.value = "01";

aspectOptions.forEach(opt => {
    const option = document.createElement('option');
    option.value = opt.value;
    option.textContent = opt.label;
    option.className = "bg-background text-text";
    aspectRatioSelect.appendChild(option);
});
aspectRatioSelect.value = "9:16";

// Image input
imageInputElement.addEventListener('change', (event) => {
    // FIX: Cast event.target to HTMLInputElement to access the 'files' property.
    const file = (event.target as HTMLInputElement).files[0];
    if (file) {
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
            alert('Chỉ chấp nhận file ảnh (JPEG, PNG, WEBP).');
            return;
        }
        faceImageFile = file;
        imageFilename.textContent = file.name;
        const reader = new FileReader();
        reader.onloadend = () => {
            // FIX: Cast reader.result to string to assign it to the 'src' attribute.
            imagePreview.src = reader.result as string;
            imageInputInitial.classList.add('hidden');
            imageInputPreviewContainer.classList.remove('hidden');
        };
        reader.readAsDataURL(file);
    } else {
        faceImageFile = null;
        imageFilename.textContent = 'PNG, JPG, WEBP';
        imageInputInitial.classList.remove('hidden');
        imageInputPreviewContainer.classList.add('hidden');
    }
    updateGenerateButtonState();
    showResultState(resultInitial);
});

// Style select
styleSelect.addEventListener('change', (event) => {
    // FIX: Cast event.target to HTMLSelectElement to access the 'value' property.
    if ((event.target as HTMLSelectElement).value === '26') {
        customPromptContainer.classList.remove('hidden');
    } else {
        customPromptContainer.classList.add('hidden');
    }
});

// Generate button
generateButton.addEventListener('click', handleGenerateClick);

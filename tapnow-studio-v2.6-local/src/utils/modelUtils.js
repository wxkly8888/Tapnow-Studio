import { GROK_VIDEO_RATIOS, RATIOS, RESOLUTIONS } from '../constants/appConstants';

export const getRatiosForModel = (modelId) => {
    if (!modelId) return RATIOS;
    if (modelId.includes('grok')) return GROK_VIDEO_RATIOS;
    return RATIOS;
};

export const getResolutionsForModel = (modelId) => {
    if (!modelId) return RESOLUTIONS;
    if (modelId.includes('jimeng-4.5')) return ['2K', '4K'];
    return RESOLUTIONS;
};

export const calculateResolution = (ratio, baseResolution) => {
    let baseW = 1024;
    let baseH = 1024;

    if (baseResolution === '1080P') { baseW = 1920; baseH = 1080; }
    else if (baseResolution === '720P') { baseW = 1280; baseH = 720; }
    else if (baseResolution === '2K') { baseW = 2048; baseH = 2048; }
    else if (baseResolution === '4K') { baseW = 3840; baseH = 2160; }

    if (ratio === 'Auto') {
        return { str: `${baseW}x${baseH}`, w: baseW, h: baseH };
    }

    const [rW, rH] = ratio.split(':').map(Number);
    if (!rW || !rH) return { str: '1024x1024', w: 1024, h: 1024 };

    let targetW;
    let targetH;

    if (Math.abs(rW - rH) < 0.1) {
        targetW = baseW; targetH = baseH;
    } else if (rW > rH) {
        targetW = (baseResolution === 'Auto' || baseResolution === '1K') ? 1280 : baseW;
        targetH = Math.round(targetW * (rH / rW));
    } else {
        targetH = (baseResolution === 'Auto' || baseResolution === '1K') ? 1280 : baseW;
        targetW = Math.round(targetH * (rW / rH));
    }

    targetW = Math.round(targetW / 16) * 16;
    targetH = Math.round(targetH / 16) * 16;

    return { str: `${targetW}x${targetH}`, w: targetW, h: targetH };
};

export const getModelParams = (modelId, ratio, resolution) => {
    const { str, w, h } = calculateResolution(ratio, resolution);
    if (modelId.includes('minimax')) {
        return { sizeStr: resolution === '4K' ? '1080p' : '720p', w, h };
    }
    if (modelId.includes('jimeng') || modelId.includes('veo')) {
        return { sizeStr: ratio, w, h };
    }
    if (modelId.includes('grok')) {
        return { sizeStr: ratio, w, h };
    }
    return { sizeStr: str, w, h };
};

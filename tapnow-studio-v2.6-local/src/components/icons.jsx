import React from 'react';

export const IconWrapper = React.memo(({ name, size = 24, className = '', ...props }) => {
    const iconData = window.lucide?.icons?.[name];
    if (!iconData) return null;

    return React.createElement(
        'svg',
        {
            xmlns: 'http://www.w3.org/2000/svg',
            width: size,
            height: size,
            viewBox: '0 0 24 24',
            fill: 'none',
            stroke: 'currentColor',
            strokeWidth: 2,
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
            className: `lucide lucide-${name} ${className}`,
            ...props,
        },
        ...iconData.map(([tag, attrs]) => React.createElement(tag, attrs))
    );
});

const createIcon = (name) => {
    const Icon = (p) => <IconWrapper name={name} {...p} />;
    Icon.displayName = `${name}Icon`;
    return Icon;
};

export const Plus = createIcon('Plus');
export const ImageIcon = createIcon('Image');
export const Video = createIcon('Video');
export const Settings = createIcon('Settings');
export const X = createIcon('X');
export const Play = createIcon('Play');
export const Layers = createIcon('Layers');
export const MousePointer2 = createIcon('MousePointer2');
export const Wand2 = createIcon('Wand2');
export const Loader2 = createIcon('Loader2');
export const LinkIcon = createIcon('Link');
export const History = createIcon('History');
export const ImagePlus = createIcon('ImagePlus');
export const Trash2 = createIcon('Trash2');
export const CheckCircle2 = createIcon('CheckCircle2');
export const Unlink = createIcon('Unlink');
export const CopyPlus = createIcon('CopyPlus');
export const ArrowRightSquare = createIcon('ArrowRightSquare');
export const MessageSquare = createIcon('MessageSquare');
export const Send = createIcon('Send');
export const Paperclip = createIcon('Paperclip');
export const FileText = createIcon('FileText');
export const FileAudio = createIcon('FileAudio');
export const FileVideo = createIcon('FileVideo');
export const FileImage = createIcon('FileImage');
export const ChevronRight = createIcon('ChevronRight');
export const ChevronLeft = createIcon('ChevronLeft');
export const MoreHorizontal = createIcon('MoreHorizontal');
export const Bot = createIcon('Bot');
export const User = createIcon('User');
export const Users = createIcon('Users');
export const GripVertical = createIcon('GripVertical');
export const Forward = createIcon('Forward');
export const RefreshCw = createIcon('RefreshCw');
export const Split = createIcon('Split');
export const Maximize2 = createIcon('Maximize2');
export const Sun = createIcon('Sun');
export const Moon = createIcon('Moon');
export const FileSearch = createIcon('FileSearch');
export const Sparkles = createIcon('Sparkles');
export const Mic = createIcon('Mic');
export const Mic2 = createIcon('Mic2');
export const Camera = createIcon('Camera');
export const Code = createIcon('Code');
export const ClipboardCopy = createIcon('ClipboardCopy');
export const Edit = createIcon('Edit');
export const LayoutGrid = createIcon('LayoutGrid');
export const Check = createIcon('Check');
export const CheckSquare = createIcon('CheckSquare');
export const Eye = createIcon('Eye');
export const Scissors = createIcon('Scissors');
export const Layout = createIcon('Layout');
export const Download = createIcon('Download');
export const Save = createIcon('Save');
export const FolderOpen = createIcon('FolderOpen');
export const Brush = createIcon('Brush');
export const Undo2 = createIcon('Undo2');
export const Eraser = createIcon('Eraser');

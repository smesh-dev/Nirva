
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { Board, CanvasItem, ItemType } from '../types';
import { mockBoards } from '../data/mockData';
import { PlusIcon, ImageIcon, NoteIcon, SparklesIcon } from './Icons';
import AIAssistant from './AIAssistant';

// Helper component for Image items on the canvas
const ImageItemComponent: React.FC<{ item: CanvasItem; onDragStart: (e: React.MouseEvent, item: CanvasItem) => void; }> = ({ item, onDragStart }) => (
    <div
        className="absolute cursor-grab rounded-lg shadow-lg overflow-hidden"
        style={{
            left: item.position.x,
            top: item.position.y,
            width: item.size.width,
            height: item.size.height
        }}
        onMouseDown={(e) => onDragStart(e, item)}
    >
        <img src={item.data.url} alt="canvas item" className="w-full h-full object-cover" draggable="false" />
    </div>
);

// Helper component for Sticky Note items on the canvas
const StickyNoteComponent: React.FC<{ item: CanvasItem; onDragStart: (e: React.MouseEvent, item: CanvasItem) => void; onUpdate: (id: string, content: string) => void; }> = ({ item, onDragStart, onUpdate }) => {
    const [content, setContent] = useState(item.data.content || '');
    
    const handleBlur = () => {
        onUpdate(item.id, content);
    };

    return (
        <div
            className="absolute cursor-grab p-4 bg-yellow-200 rounded-md shadow-lg"
            style={{
                left: item.position.x,
                top: item.position.y,
                width: item.size.width,
                height: item.size.height,
            }}
            onMouseDown={(e) => onDragStart(e, item)}
        >
            <textarea
                className="w-full h-full bg-transparent border-none resize-none focus:outline-none font-medium text-gray-800"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                onBlur={handleBlur}
                onMouseDown={(e) => e.stopPropagation()} // Prevent canvas drag when clicking textarea
            />
        </div>
    );
};


const BoardEditorPage: React.FC = () => {
    const { boardId } = useParams();
    const [board, setBoard] = useState<Board | null>(null);
    const [items, setItems] = useState<CanvasItem[]>([]);
    const [pan, setPan] = useState({ x: 0, y: 0 });
    const [isPanning, setIsPanning] = useState(false);
    const [isDraggingItem, setIsDraggingItem] = useState(false);
    const [draggedItem, setDraggedItem] = useState<{ item: CanvasItem; offset: { x: number; y: number } } | null>(null);
    const canvasRef = useRef<HTMLDivElement>(null);
    const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);

    useEffect(() => {
        const foundBoard = mockBoards.find(b => b.id === boardId);
        if (foundBoard) {
            setBoard(foundBoard);
            setItems(foundBoard.items);
        }
    }, [boardId]);

    const handleMouseDown = (e: React.MouseEvent) => {
        if (e.button !== 0) return; // Only left click
        setIsPanning(true);
    };
    
    const handleMouseUp = () => {
        setIsPanning(false);
        setIsDraggingItem(false);
        setDraggedItem(null);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (isPanning && !isDraggingItem) {
            setPan(prev => ({ x: prev.x + e.movementX, y: prev.y + e.movementY }));
        }
        if (isDraggingItem && draggedItem && canvasRef.current) {
            const canvasRect = canvasRef.current.getBoundingClientRect();
            const newX = e.clientX - canvasRect.left - draggedItem.offset.x - pan.x;
            const newY = e.clientY - canvasRect.top - draggedItem.offset.y - pan.y;
            
            setItems(prevItems => prevItems.map(item => 
                item.id === draggedItem.item.id ? { ...item, position: { x: newX, y: newY } } : item
            ));
        }
    };
    
    const handleItemDragStart = (e: React.MouseEvent, item: CanvasItem) => {
        e.stopPropagation();
        if (e.button !== 0) return;
        setIsPanning(false);
        setIsDraggingItem(true);
        
        const offsetX = e.clientX - item.position.x - pan.x - (canvasRef.current?.getBoundingClientRect().left || 0);
        const offsetY = e.clientY - item.position.y - pan.y - (canvasRef.current?.getBoundingClientRect().top || 0);

        setDraggedItem({ item, offset: { x: offsetX, y: offsetY } });
    };

    const updateNoteContent = (id: string, content: string) => {
        setItems(prevItems => prevItems.map(item => 
            item.id === id ? { ...item, data: { ...item.data, content } } : item
        ));
    };

    const addItem = (type: ItemType, data: any = {}) => {
        if (!canvasRef.current) return;
        const canvasRect = canvasRef.current.getBoundingClientRect();
        const centerX = (canvasRect.width / 2) - pan.x;
        const centerY = (canvasRect.height / 2) - pan.y;

        const newItem: CanvasItem = {
            id: `item-${Date.now()}`,
            boardId: boardId!,
            type,
            position: { x: centerX, y: centerY },
            size: type === 'note' ? { width: 200, height: 200 } : { width: 300, height: 450 },
            data,
        };
        setItems(prev => [...prev, newItem]);
    };

    const addImageFromAI = useCallback((url: string, prompt: string) => {
        addItem('ai_image', { url, prompt });
    }, [pan]); // pan is a dependency

    if (!board) {
        return <div className="pt-24 text-center">Loading board...</div>;
    }

    return (
        <div className="w-screen h-screen overflow-hidden bg-gray-50" ref={canvasRef} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp}>
            {/* Header */}
            <div className="fixed top-0 left-0 right-0 z-10 flex items-center justify-between p-4 bg-white/50 backdrop-blur-md">
                <h1 className="text-xl font-bold">{board.title}</h1>
                <div className="flex items-center gap-2">
                    <button onClick={() => addItem('image', { url: 'https://picsum.photos/300/450' })} className="control-button"><ImageIcon className="w-5 h-5"/> Add Image</button>
                    <button onClick={() => addItem('note', { content: 'New Note' })} className="control-button"><NoteIcon className="w-5 h-5"/> Add Note</button>
                    <button onClick={() => setIsAIAssistantOpen(true)} className="control-button bg-blue-500 text-white hover:bg-blue-600"><SparklesIcon className="w-5 h-5"/> AI Assistant</button>
                </div>
            </div>

            {/* Canvas */}
            <div 
                className="w-full h-full"
                onMouseDown={handleMouseDown}
            >
                <div 
                    className="relative w-full h-full transform transition-transform duration-75 ease-out"
                    style={{ transform: `translate(${pan.x}px, ${pan.y}px)` }}
                >
                    {items.map(item => {
                        if (item.type === 'image' || item.type === 'ai_image') {
                            return <ImageItemComponent key={item.id} item={item} onDragStart={handleItemDragStart} />;
                        }
                        if (item.type === 'note') {
                            return <StickyNoteComponent key={item.id} item={item} onDragStart={handleItemDragStart} onUpdate={updateNoteContent}/>;
                        }
                        return null;
                    })}
                </div>
            </div>
            
            <AIAssistant 
                isOpen={isAIAssistantOpen} 
                onClose={() => setIsAIAssistantOpen(false)} 
                boardItems={items}
                onImageGenerated={addImageFromAI}
            />
        </div>
    );
};

export default BoardEditorPage;

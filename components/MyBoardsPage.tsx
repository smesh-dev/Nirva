
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Board } from '../types';
import { mockBoards } from '../data/mockData';
import { PlusIcon } from './Icons';

const MyBoardsPage: React.FC = () => {
  const [boards, setBoards] = useState<Board[]>(mockBoards);
  const navigate = useNavigate();

  const createNewBoard = () => {
    const newBoard: Board = {
      id: `board-${Date.now()}`,
      userId: 'user-1',
      title: 'Untitled Board',
      coverImage: `https://picsum.photos/seed/new${Date.now()}/400/300`,
      createdAt: new Date().toISOString(),
      items: [],
    };
    setBoards(prevBoards => [newBoard, ...prevBoards]);
    navigate(`/board/${newBoard.id}`);
  };

  return (
    <div className="p-8 pt-24 max-w-screen-2xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800">My Boards</h1>
        <button 
          onClick={createNewBoard}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors shadow-sm"
        >
          <PlusIcon className="w-5 h-5" />
          Create Board
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {boards.map(board => (
          <div 
            key={board.id} 
            className="cursor-pointer group" 
            onClick={() => navigate(`/board/${board.id}`)}
          >
            <div className="aspect-[4/3] bg-gray-100 rounded-xl overflow-hidden shadow-md transition-all duration-300 group-hover:shadow-xl group-hover:scale-105">
              <img src={board.coverImage} alt={board.title} className="w-full h-full object-cover" />
            </div>
            <div className="mt-4">
              <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors">{board.title}</h3>
              <p className="text-sm text-gray-500">{new Date(board.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
        ))}
         {/* Add new board tile */}
        <div 
            className="cursor-pointer group" 
            onClick={createNewBoard}
          >
            <div className="aspect-[4/3] bg-gray-100 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-300 transition-all duration-300 group-hover:border-blue-500 group-hover:bg-blue-50 group-hover:scale-105">
                <div className="text-center text-gray-500 group-hover:text-blue-600">
                    <PlusIcon className="w-10 h-10 mx-auto" />
                    <p className="mt-2 font-semibold">Create New Board</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default MyBoardsPage;

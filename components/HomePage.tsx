
import React, { useState } from 'react';
import { FeedImage, Board } from '../types';
import { mockFeedImages, mockBoards } from '../data/mockData';
import Modal from './Modal';
import { PlusIcon } from './Icons';

const HomePage: React.FC = () => {
  const [images] = useState<FeedImage[]>(mockFeedImages);
  const [selectedImage, setSelectedImage] = useState<FeedImage | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTag, setActiveTag] = useState('All');

  const tags = ['All', 'Design', 'Tech', 'Fashion', 'Architecture'];

  const filteredImages = images.filter(image => {
    const matchesSearch = image.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = activeTag === 'All' || image.tags.includes(activeTag);
    return matchesSearch && matchesTag;
  });

  return (
    <div className="p-8 pt-24 max-w-screen-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Discover Inspiration</h1>
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search for ideas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
          <div className="flex items-center gap-2 overflow-x-auto">
            {tags.map(tag => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTag === tag ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-6">
        {filteredImages.map((image) => (
          <div key={image.id} className="mb-6 break-inside-avoid cursor-pointer group relative" onClick={() => setSelectedImage(image)}>
            <img src={image.url} alt={image.title} className="w-full h-auto rounded-lg shadow-md transition-transform duration-300 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-end p-4">
              <h3 className="text-white font-bold text-lg">{image.title}</h3>
            </div>
          </div>
        ))}
      </div>
      
      <Modal isOpen={!!selectedImage} onClose={() => setSelectedImage(null)} title={selectedImage?.title}>
        {selectedImage && (
          <div>
            <img src={selectedImage.url} alt={selectedImage.title} className="w-full h-auto rounded-lg mb-4" />
            <p className="text-gray-600 mb-4">by {selectedImage.author}</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedImage.tags.map(tag => (
                <span key={tag} className="bg-gray-200 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded-full">{tag}</span>
              ))}
            </div>
            <div className="space-y-2">
                <h3 className="text-lg font-semibold text-gray-800">Save to Board</h3>
                {mockBoards.slice(0, 3).map(board => (
                    <button key={board.id} className="w-full text-left flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 transition-colors">
                        <img src={board.coverImage} alt={board.title} className="w-10 h-10 rounded-md object-cover" />
                        <span className="font-medium text-gray-700">{board.title}</span>
                    </button>
                ))}
                 <button className="w-full text-left flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="w-10 h-10 rounded-md bg-gray-200 flex items-center justify-center">
                        <PlusIcon className="w-5 h-5 text-gray-600" />
                    </div>
                    <span className="font-medium text-gray-700">Create new board</span>
                </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default HomePage;

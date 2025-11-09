import { useState, useEffect } from 'react';
import Header from './components/Header';
import ImageList from './components/ImageList';
import Skeleton from './components/Skeleton';
import UploadModal from './components/UploadModal';
import type { Image } from './types';


const App = () => {
  const [images, setImages] = useState<Image[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState<string>('');
  const [limit, setLimit] = useState<number>(12);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const fetchImages = async (searchQuery: string = '', searchLimit: number = 12) => {
    setLoading(true);
    
    // Use different API endpoints based on whether we're searching or fetching
    let url: string;
    
    if (searchQuery.trim()) {
      // Use semantic search API for search queries
      url = `${import.meta.env.VITE_IMAGE_SEARCH_URL}`;
      const params = new URLSearchParams();
      params.append('q', searchQuery.trim());
      params.append('limit', searchLimit.toString());
      url += `?${params.toString()}`;
    } else {
      // Use regular API for fetching available images
      url = `${import.meta.env.VITE_IMAGE_API_URL}`;
      const params = new URLSearchParams();
      params.append('limit', searchLimit.toString());
      url += `?${params.toString()}`;
    }
    
    try {
      const response = await fetch(url);
      const data = await response.json();
      
      // Map API response to Image type
      const mappedImages: Image[] = data.results.map((item: any) => ({
        id: item.id,
        urls: {
          regular: item.imageUrl,
          small: item.imageUrl,
          thumb: item.imageUrl,
        },
        alt_description: item.title || 'Image',
        user: { name: 'Unknown' },
        likes: 0,
        imageUrl: item.imageUrl,
      }));
      
      setImages(mappedImages);
    } catch (error) {
      console.error('Error fetching images:', error);
    }
    setLoading(false);
  };

  // Fetch default images on initial load
  useEffect(() => {
    fetchImages();
  }, []);

  // Fetch images when query or limit changes
  useEffect(() => {
    if (query) {
      fetchImages(query, limit);
    }
  }, [query, limit]);

  const handleSearch = (newQuery: string) => {
    setQuery(newQuery);
    setLimit(12);
  };

  const loadMore = () => {
    setLimit((prevLimit) => prevLimit + 12);
  };

  const handleUploadComplete = (urls: string[]) => {
    const newImages: Image[] = urls.map((url, index) => ({
      id: `${new Date().getTime()}-${index}`,
      urls: { regular: url, small: url, thumb: url },
      alt_description: 'Uploaded image',
      user: { name: 'You' },
      likes: 0,
    }));
    setImages((prevImages) => [...newImages, ...prevImages]);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onSearch={handleSearch} onUploadClick={() => setIsUploadModalOpen(true)} />
      {loading && images.length === 0 ? (
        <Skeleton />
      ) : (
        <ImageList images={images} />
      )}
      {images.length > 0 && (
        <div className="container mx-auto px-6 pb-12 text-center">
          <button
            onClick={loadMore}
            disabled={loading}
            className="px-8 py-3 text-white bg-black rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-black disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-semibold flex items-center gap-2 mx-auto"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Loading...
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Load More
              </>
            )}
          </button>
        </div>
      )}
      {isUploadModalOpen && (
        <UploadModal
          onClose={() => setIsUploadModalOpen(false)}
          onUploadComplete={handleUploadComplete}
        />
      )}
    </div>
  );
};

export default App;
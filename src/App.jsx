import React, { useState, useEffect } from 'react';
import axios from 'axios'; // Import axios
import BreedCard from './components/BreedCard';

function App() {
  const [breeds, setBreeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBreeds = async () => {
      try {
        // Use axios to fetch data
        const response = await axios.get('https://dogapi.dog/api/v2/breeds');
        setBreeds(response.data.data); // Axios wraps the response in a `data` object
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBreeds();
  }, []);

  if (loading) {
    return <div className="text-center text-gray-500 mt-10">Loading dog breeds...</div>;
  }

  if (error) {
    return <div className="text-center text-red-500 mt-10">Error: {error}</div>;
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <h1 className="text-4xl sm:text-5xl font-bold text-center text-red-700 mb-8 sm:mb-12">
        Dog Breeds
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {breeds.map(breed => (
          <BreedCard key={breed.id} breed={breed.attributes} />
        ))}
      </div>
    </div>
  );
}

export default App;

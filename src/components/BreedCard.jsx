import React from 'react';

const BreedCard = ({ breed }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 ease-in-out">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-red-700 mb-2">{breed.name}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">{breed.description}</p>
        <div className="text-sm text-gray-600">
          <p>
            <strong>Life Span:</strong> {breed.life.min} - {breed.life.max} years
          </p>
          <p>
            <strong>Hypoallergenic:</strong> 
            <span className={`font-semibold ${breed.hypoallergenic ? 'text-green-600' : 'text-red-600'}`}>
              {breed.hypoallergenic ? ' Yes' : ' No'}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default BreedCard;


import React from 'react';
import { Business } from '../types';

interface BusinessCardProps {
  business: Business;
}

const BusinessCard: React.FC<BusinessCardProps> = ({ business }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-slate-100 flex flex-col h-full group">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={business.image} 
          alt={business.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {business.category}
        </div>
        {business.hasOffer && (
          <div className="absolute bottom-4 right-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
            🔥 {business.offerText}
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-slate-800 leading-tight">{business.name}</h3>
          <div className="flex items-center bg-green-50 text-green-700 px-2 py-1 rounded text-sm font-semibold">
            <i className="fas fa-star mr-1 text-xs"></i> {business.rating}
          </div>
        </div>
        <p className="text-slate-600 text-sm mb-4 line-clamp-2 flex-grow">{business.description}</p>
        <div className="space-y-2 border-t pt-4 border-slate-50">
          <div className="flex items-center text-slate-500 text-sm">
            <i className="fas fa-map-marker-alt w-5 text-blue-500"></i>
            <span className="truncate">{business.location}</span>
          </div>
          <div className="flex items-center text-slate-500 text-sm">
            <i className="fas fa-phone w-5 text-blue-500"></i>
            <span>{business.contact}</span>
          </div>
        </div>
        <button className="mt-5 w-full bg-slate-900 text-white py-2 rounded-xl font-semibold hover:bg-slate-800 transition-colors">
          View Details
        </button>
      </div>
    </div>
  );
};

export default BusinessCard;

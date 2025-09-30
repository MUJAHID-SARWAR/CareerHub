import React from 'react';
import { MapPin, Clock, DollarSign, Building2 } from 'lucide-react';
import { Job } from '../data/jobs';

interface JobCardProps {
  job: Job;
  featured?: boolean;
}

const JobCard: React.FC<JobCardProps> = ({ job, featured = false }) => {
  // Generate a professional image based on job category
  const getCategoryImage = (category: string) => {
    const imageMap: { [key: string]: string } = {
      'Technology': 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop',
      'Design': 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop',
      'Marketing': 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop',
      'Sales': 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop',
      'Finance': 'https://images.pexels.com/photos/159888/pexels-photo-159888.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop',
      'Healthcare': 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop',
      'Education': 'https://images.pexels.com/photos/301926/pexels-photo-301926.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop'
    };
    return imageMap[category] || 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop';
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 group hover:scale-105 ${
      featured ? 'ring-2 ring-purple-200' : ''
    }`}>
      {featured && (
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xs font-medium px-3 py-1 rounded-full inline-block mb-4">
          Featured
        </div>
      )}
      
      {/* Job Category Image */}
      <div className="mb-4 overflow-hidden rounded-lg">
        <img 
          src={getCategoryImage(job.category)} 
          alt={`${job.category} job`}
          className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-purple-600 transition-colors duration-200">
            {job.title}
          </h3>
          <div className="flex items-center text-gray-600 mt-1">
            <Building2 className="w-4 h-4 mr-1" />
            <span className="text-sm">{job.company}</span>
          </div>
        </div>
        <div className="text-sm text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
          {job.category}
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-gray-600">
          <MapPin className="w-4 h-4 mr-2" />
          <span className="text-sm">{job.location}</span>
        </div>
        <div className="flex items-center text-gray-600">
          <DollarSign className="w-4 h-4 mr-2" />
          <span className="text-sm">{job.salary}</span>
        </div>
        <div className="flex items-center text-gray-600">
          <Clock className="w-4 h-4 mr-2" />
          <span className="text-sm">{job.type}</span>
        </div>
      </div>

      <p className="text-gray-700 text-sm mb-4 line-clamp-3">
        {job.description}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500">
          Posted {new Date(job.postedDate).toLocaleDateString()}
        </span>
        <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-200">
          View Details
        </button>
      </div>
    </div>
  );
};

export default JobCard;
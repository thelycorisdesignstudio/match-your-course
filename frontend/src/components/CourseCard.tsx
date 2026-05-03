import React from 'react';
import { motion } from 'motion/react';
import { Calendar, ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Course } from '../types';
import MatchScore from './MatchScore';

interface CourseCardProps {
  course: Course;
  idx: number;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, idx }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.05 }}
      className="bg-white group cursor-pointer"
    >
      <div className="relative aspect-[4/3] overflow-hidden mb-6">
        <img 
          src={`https://picsum.photos/seed/${course.id}/800/600`}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <div className="bg-dis-green px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest text-dis-dark shadow-sm">
            LIMITED TIME
            <div className="text-[12px] normal-case font-black mt-[-2px]">{course.matchScore}% Match</div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black uppercase tracking-tight text-dis-dark group-hover:text-dis-red transition-colors">
            {course.title}
          </h3>
        </div>
        
        <div className="flex items-center gap-2 text-dis-dark/60 text-sm font-medium">
          <Calendar size={16} />
          <span>Available from 30th Mar - 24th May, 2025</span>
        </div>

        <div className="flex items-center gap-2 text-dis-dark/40 text-[10px] font-bold uppercase tracking-widest pt-2 border-t border-gray-100">
          <MapPin size={12} />
          <span>{course.provider} • {course.level}</span>
        </div>

        <Link 
          to={`/course/${course.id}`}
          className="inline-flex items-center gap-2 text-dis-red text-xs font-bold uppercase tracking-widest pt-4 group-hover:gap-3 transition-all"
        >
          View Details <ArrowRight size={14} />
        </Link>
      </div>
    </motion.div>
  );
};

export default CourseCard;

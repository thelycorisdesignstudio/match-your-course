import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { LearnerModel } from '../types';

interface LearnerProfileProps {
  model: LearnerModel;
}

export default function LearnerProfile({ model }: LearnerProfileProps) {
  const cognitiveData = [
    { subject: 'Systems', A: model.cognitiveStyle.systems, fullMark: 100 },
    { subject: 'Narrative', A: model.cognitiveStyle.narrative, fullMark: 100 },
    { subject: 'Data', A: model.cognitiveStyle.data, fullMark: 100 },
    { subject: 'Abstraction', A: model.cognitiveStyle.abstraction, fullMark: 100 },
  ];

  const motivationData = [
    { subject: 'Mastery', A: model.motivationTopology.mastery, fullMark: 100 },
    { subject: 'Social', A: model.motivationTopology.socialValidation, fullMark: 100 },
    { subject: 'Career', A: model.motivationTopology.careerOutcome, fullMark: 100 },
    { subject: 'Curiosity', A: model.motivationTopology.curiosity, fullMark: 100 },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-12 rounded-3xl shadow-sm border border-gray-100">
      <div className="flex flex-col items-center">
        <h3 className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-[0.2em] mb-8">Cognitive Style</h3>
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={cognitiveData}>
              <PolarGrid stroke="#f5f5f7" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#1d1d1f', fontSize: 10, fontWeight: '700', textTransform: 'uppercase' }} />
              <Radar
                name="Alex"
                dataKey="A"
                stroke="var(--color-dis-red)"
                fill="var(--color-dis-red)"
                fillOpacity={0.1}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="flex flex-col items-center">
        <h3 className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-[0.2em] mb-8">Motivation Topology</h3>
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={motivationData}>
              <PolarGrid stroke="#f5f5f7" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#1d1d1f', fontSize: 10, fontWeight: '700', textTransform: 'uppercase' }} />
              <Radar
                name="Alex"
                dataKey="A"
                stroke="var(--color-dis-red)"
                fill="var(--color-dis-red)"
                fillOpacity={0.1}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="md:col-span-2 mt-8">
        <h3 className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-[0.2em] mb-10 text-center">Challenge Calibration</h3>
        <div className="flex items-center justify-between px-4">
          <div className="flex flex-col items-center w-full">
            <div className="w-full bg-dis-dark/5 h-2 rounded-full overflow-hidden flex">
              <div 
                className="h-full bg-dis-green transition-all duration-500" 
                style={{ width: `${model.challengeCalibration.comfort}%` }} 
              />
              <div 
                className="h-full bg-dis-red transition-all duration-500" 
                style={{ width: `${model.challengeCalibration.productiveStruggle}%` }} 
              />
              <div 
                className="h-full bg-dis-coral transition-all duration-500" 
                style={{ width: `${model.challengeCalibration.overwhelmed}%` }} 
              />
            </div>
            <div className="flex justify-between w-full mt-4 text-[9px] font-black text-dis-dark/40 uppercase tracking-[0.2em]">
              <span>Comfort</span>
              <span>Productive Struggle</span>
              <span>Overwhelmed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

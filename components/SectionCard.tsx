
import React from 'react';

interface SectionCardProps {
  title: string;
  children: React.ReactNode;
}

const SectionCard: React.FC<SectionCardProps> = ({ title, children }) => {
  return (
    <section className="bg-gray-800/50 border border-gray-700 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold text-blue-300 p-4 border-b border-gray-700">
        {title}
      </h2>
      <div className="p-4">
        {children}
      </div>
    </section>
  );
};

export default SectionCard;

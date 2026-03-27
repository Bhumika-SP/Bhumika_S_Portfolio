import React from 'react';
import PageTransition from '../components/ui/PageTransition';
import SectionTitle from '../components/ui/SectionTitle';
import TimelineItem from '../components/experience/TimelineItem';
import { experiences } from '../data/experiences';


const Experience: React.FC = () => {
  return (
    <PageTransition>
      <div className="container section">
        <SectionTitle 
          title="Work Experience" 
          subtitle="My professional journey"
          align="center"
          className="max-w-xl mx-auto"
        />



        <div className="relative pb-12">
          {experiences.map((experience, index) => (
            <TimelineItem
              key={experience.id}
              experience={experience}
              index={index}
              isLast={index === experiences.length - 1}
            />
          ))}
        </div>
      </div>
    </PageTransition>
  );
};

export default Experience;
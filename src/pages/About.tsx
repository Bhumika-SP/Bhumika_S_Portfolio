import React from 'react';
import PageTransition from '../components/ui/PageTransition';
import SectionTitle from '../components/ui/SectionTitle';
import { motion } from 'framer-motion';
import { Award, Download } from 'lucide-react';
import Button from '../components/ui/Button';

const About: React.FC = () => {
  return (
    <PageTransition>
      <div className="container section ">
        <SectionTitle 
          title="About Me" 
          subtitle="Get to know me better"
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Image Column */}
          <motion.div 
            className="lg:col-span-2"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="sticky top-24">
              <div className="relative">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden border-2 border-neon-blue">
                  <img 
                    src="/imgs/image.png" 
                    alt="Bhumika Profile" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-neon-purple opacity-20 animate-pulse"></div>
                <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-neon-blue opacity-20 animate-pulse"></div>
              </div>
              
              <div className="mt-8">
                <Button 
                  href="https://drive.google.com/file/d/1eDgWnImTud_fQsbZ8BDCeh5MSVMBnzal/view?usp=sharing"
                  variant="primary"
                  icon={<Download size={20} />}
                  iconPosition="left"
                  className="w-full"
                  download
                >
                  Download Resume
                </Button>
              </div>
            </div>
          </motion.div>
          
          {/* Content Column */}
          <div className="lg:col-span-3 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-2xl font-heading font-semibold mb-4">Who I Am</h3>
              <div className="space-y-4 text-gray-300">
                <p>
                  I'm Bhumika, a Computer Science and Engineering student focused on building efficient software.
                </p>
                <p>
                  I enjoy working with Java and Spring Boot on the backend, and JavaScript with React on the frontend.
                </p>
                <p>
                  I write clean code and aim to create smooth, user-friendly experiences.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="text-2xl font-heading font-semibold mb-4">Education</h3>
              
              {/* Bachelor */}
              <div className="card border-gray-800 mb-6">
                <div className="flex items-center mb-2">
                  <Award className="text-neon-purple mr-2" size={20} />
                  <h4 className="font-heading font-medium">Bachelor of Engineering in Computer Science</h4>
                </div>
                <p className="text-neon-blue mb-1">Rajarajeswari College of Engineering</p>
                <p className="text-sm text-gray-400">2022 - 2026</p>
                <p className="text-gray-300 mt-1">Grade: 8.38/10 (Current)</p>
                <p className="mt-3 text-gray-300">
                  A motivated Computer Science student with hands-on experience in Java, Data Structures, and Web Development. I consistently practice coding and build projects to strengthen my problem-solving and development skills.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <h3 className="text-2xl font-heading font-semibold mb-4">My Approach</h3>
              <div className="space-y-4 text-gray-300">
                <p>
                  I focus on understanding problems clearly and building practical solutions.
                </p>
                <ul className="list-disc list-inside space-y-2 pl-4">
                  <li>Plan before coding</li>
                  <li>Write clean, readable code</li>
                  <li>Test often and improve continuously</li>
                  <li>Keep up with new technologies</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default About;

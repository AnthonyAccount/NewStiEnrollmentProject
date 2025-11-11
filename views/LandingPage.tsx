import React from 'react';
import { STILogo, BookOpenIcon, BuildingIcon, PhoneIcon } from '../components/icons';
import { curriculumData } from '../data/curriculumData';

const programsToShow = [
    { id: 'BSIT', icon: <BookOpenIcon className="w-8 h-8 text-yellow-400" /> },
    { id: 'BSCS', icon: <BookOpenIcon className="w-8 h-8 text-yellow-400" /> },
    { id: 'BSCpE', icon: <BookOpenIcon className="w-8 h-8 text-yellow-400" /> },
    { id: 'BSHM', icon: <BookOpenIcon className="w-8 h-8 text-yellow-400" /> },
    { id: 'BSTM', icon: <BookOpenIcon className="w-8 h-8 text-yellow-400" /> },
    { id: 'TVL-ICT', icon: <BookOpenIcon className="w-8 h-8 text-yellow-400" /> },
];

const LandingPage: React.FC<{ onGoToLogin: () => void }> = ({ onGoToLogin }) => {
    return (
        <div className="bg-gray-50 font-sans text-gray-800">
            {/* Header */}
            <header className="sticky top-0 bg-white/80 backdrop-blur-md shadow-sm z-50">
                <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
                    <a href="#" className="flex items-center gap-3">
                        <STILogo className="w-10 h-10" />
                        <span className="text-xl font-bold text-blue-900">STI College Davao</span>
                    </a>
                    <div className="hidden md:flex items-center space-x-6">
                        <a href="#home" className="text-gray-600 hover:text-blue-800 font-semibold">Home</a>
                        <a href="#programs" className="text-gray-600 hover:text-blue-800 font-semibold">Programs</a>
                        <a href="#about" className="text-gray-600 hover:text-blue-800 font-semibold">About</a>
                        <a href="#contact" className="text-gray-600 hover:text-blue-800 font-semibold">Contact</a>
                    </div>
                    <button onClick={onGoToLogin} className="px-5 py-2 font-bold text-blue-900 bg-yellow-400 rounded-full hover:bg-yellow-500 transition-colors shadow-sm">
                        Admin Login
                    </button>
                </nav>
            </header>

            <main>
                {/* Hero Section */}
                <section id="home" className="relative bg-blue-900 text-white pt-24 pb-32">
                     <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FBBF24_1px,transparent_1px)] [background-size:16px_16px]"></div>
                    <div className="container mx-auto px-6 text-center relative">
                        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">Forge Your Future at STI College Davao</h1>
                        <p className="text-lg md:text-xl text-blue-200 max-w-3xl mx-auto mb-8">
                            Explore our industry-driven programs in Information Technology, Hospitality, Business, and more. Your journey to success starts here.
                        </p>
                        <a href="#programs" className="px-8 py-4 font-bold text-blue-900 bg-yellow-400 rounded-full hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105 shadow-lg text-lg">
                            Enroll for S.Y. 2025-2026!
                        </a>
                    </div>
                </section>

                {/* Programs Section */}
                <section id="programs" className="py-20 bg-white">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold text-blue-900">Our Academic Programs</h2>
                            <p className="text-gray-600 mt-2">Real-world education for a real-world career.</p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {programsToShow.map(({ id, icon }) => {
                                const program = curriculumData.find(p => p.courseId === id);
                                if (!program) return null;
                                return (
                                    <div key={id} className="bg-gray-50 p-6 rounded-lg border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                        <div className="flex items-center gap-4 mb-3">
                                            <div className="bg-blue-800 p-3 rounded-full">{icon}</div>
                                            <h3 className="text-xl font-bold text-blue-900">{program.courseCode}</h3>
                                        </div>
                                        <p className="text-gray-700">{program.courseName}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* About Section */}
                <section id="about" className="py-20 bg-gray-50">
                    <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                        <div className="text-center md:text-left">
                            <h2 className="text-3xl md:text-4xl font-bold text-blue-900">About STI College Davao</h2>
                            <p className="text-gray-600 mt-4 leading-relaxed">
                                STI College Davao is committed to providing real-life education to aspiring professionals. With our state-of-the-art facilities, experienced faculty, and a curriculum designed with industry partners, we ensure our graduates are job-ready, career-focused, and equipped with the skills needed to succeed in a competitive world.
                            </p>
                        </div>
                         <div className="bg-blue-800 p-8 rounded-lg text-white shadow-lg">
                             <BuildingIcon className="w-12 h-12 text-yellow-400 mb-4" />
                            <h3 className="text-2xl font-bold mb-2">Our Mission</h3>
                            <p className="text-blue-200">
                                To be the leader in innovative and relevant education that nurtures individuals to become competent and responsible members of society.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="py-20 bg-white">
                     <div className="container mx-auto px-6 text-center">
                         <h2 className="text-3xl md:text-4xl font-bold text-blue-900">Get in Touch</h2>
                         <p className="text-gray-600 mt-2 mb-8">We're here to help you on your educational journey.</p>
                        <div className="flex flex-col md:flex-row justify-center items-center gap-8 max-w-4xl mx-auto">
                           <div className="bg-gray-50 p-6 rounded-lg text-left w-full flex items-center gap-4">
                               <PhoneIcon className="w-10 h-10 text-blue-800 flex-shrink-0" />
                               <div>
                                   <h4 className="font-bold text-lg text-gray-800">Contact Details</h4>
                                   <p className="text-gray-600">Phone: (082) 222-0914 / 305-219</p>
                                   <p className="text-gray-600">Email: davao@sti.edu</p>
                               </div>
                           </div>
                            <div className="bg-gray-50 p-6 rounded-lg text-left w-full flex items-center gap-4">
                                <BuildingIcon className="w-10 h-10 text-blue-800 flex-shrink-0" />
                               <div>
                                   <h4 className="font-bold text-lg text-gray-800">Our Location</h4>
                                   <p className="text-gray-600">506 J.P. Laurel Ave., cor. Acacia, Davao City</p>
                               </div>
                           </div>
                        </div>
                     </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-blue-900 text-white">
                <div className="container mx-auto px-6 py-6 text-center text-sm text-blue-200">
                    &copy; {new Date().getFullYear()} STI College Davao. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
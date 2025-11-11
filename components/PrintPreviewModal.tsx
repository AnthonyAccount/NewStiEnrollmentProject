import React, { useState } from 'react';
import { STILogo, PrintIcon } from './icons';
import { Student, Subject } from '../types';

// Declare libraries loaded from CDN
declare const jspdf: any;
declare const html2canvas: any;

// A simplified version of the row from the form, only what's needed for display
interface FormSubjectRow {
    code: string;
    description: string;
    units: number | null;
}

interface PrintPreviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    student: Student;
    enrolledSubjects: FormSubjectRow[];
    deficiencies: Subject[];
    remarks: string;
    schoolYear: string;
    semester: string;
}

const PrintPreviewModal: React.FC<PrintPreviewModalProps> = ({ 
    isOpen, 
    onClose,
    student,
    enrolledSubjects,
    deficiencies,
    remarks,
    schoolYear,
    semester
}) => {
    const [isGenerating, setIsGenerating] = useState(false);
    
    if (!isOpen) return null;

    const handleGeneratePdf = () => {
        const { jsPDF } = jspdf;
        const input = document.getElementById('printable-form');
        if (!input) return;

        setIsGenerating(true);

        html2canvas(input, {
            scale: 2.5, // Higher scale for better quality
            useCORS: true,
            logging: false,
            backgroundColor: '#ffffff'
        }).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });

            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            
            const imgProps= pdf.getImageProperties(imgData);
            const imgWidth = imgProps.width;
            const imgHeight = imgProps.height;
            
            const ratio = imgHeight / imgWidth;
            
            const margin = 10; // 10mm margin
            const contentWidth = pdfWidth - (margin * 2);
            const contentHeight = pdfHeight - (margin * 2);

            let finalWidth = contentWidth;
            let finalHeight = finalWidth * ratio;

            if (finalHeight > contentHeight) {
                finalHeight = contentHeight;
                finalWidth = finalHeight / ratio;
            }

            const x = (pdfWidth - finalWidth) / 2;
            const y = margin;
            
            pdf.addImage(imgData, 'PNG', x, y, finalWidth, finalHeight);
            pdf.save(`Enrollment_Form_${student.studentIdNo || student.name.replace(' ','_')}.pdf`);
            setIsGenerating(false);
        }).catch(err => {
            console.error("Error generating PDF:", err);
            alert("Sorry, there was an error generating the PDF. Please try again.");
            setIsGenerating(false);
        });
    };

    const validSubjects = enrolledSubjects.filter(s => s.code && s.units);
    const totalUnits = validSubjects.reduce((sum, s) => sum + (s.units || 0), 0);
    
    const nameParts = student.name.split(' ');
    const lastName = nameParts.pop() || '';
    const firstNameAndMiddle = nameParts.join(' ');
    const formattedName = `${lastName}, ${firstNameAndMiddle}`.toUpperCase();

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-start p-4 overflow-y-auto">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl my-8 flex flex-col">
                <div className="p-4 bg-slate-100 rounded-t-lg flex justify-between items-center print:hidden">
                    <h3 className="text-lg font-bold text-slate-800">Print Preview</h3>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleGeneratePdf}
                            disabled={isGenerating}
                            className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-800 text-white font-bold rounded-lg hover:bg-blue-900 transition shadow-sm text-sm disabled:bg-blue-400 disabled:cursor-not-allowed min-w-[160px]"
                        >
                            {isGenerating ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Generating PDF...
                                </>
                            ) : (
                                <>
                                    <PrintIcon className="w-5 h-5" />
                                    Download PDF
                                </>
                            )}
                        </button>
                        <button
                            onClick={onClose}
                            className="px-4 py-2 bg-slate-200 text-slate-800 font-semibold rounded-lg hover:bg-slate-300 transition text-sm"
                        >
                            Close
                        </button>
                    </div>
                </div>

                <div id="printable-form" className="p-8 text-black bg-white">
                    <header className="flex items-center justify-between mb-6 border-b-2 pb-4 border-gray-400">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">STI College Davao</h1>
                            <h2 className="text-3xl font-extrabold mt-1 text-black tracking-wide">ENROLLMENT TRIAL FORM</h2>
                        </div>
                        <STILogo className="w-20 h-20 text-gray-900" />
                    </header>

                    <section className="mb-6 border border-gray-300 rounded-lg p-4">
                        <div className="grid grid-cols-3 gap-x-6 gap-y-3 text-sm">
                            <div className="col-span-2"><p className="text-xs text-gray-500 uppercase font-semibold">Name</p><p className="font-bold text-gray-900 text-base">{formattedName}</p></div>
                            <div><p className="text-xs text-gray-500 uppercase font-semibold">Course & Year</p><p className="font-bold text-gray-900">{student.courseId} / {student.yearLevel}</p></div>
                            <div><p className="text-xs text-gray-500 uppercase font-semibold">Student No.</p><p className="font-bold text-gray-900">{student.studentIdNo || 'N/A (New)'}</p></div>
                            <div><p className="text-xs text-gray-500 uppercase font-semibold">Semester</p><p className="font-bold text-gray-900">{semester}</p></div>
                            <div><p className="text-xs text-gray-500 uppercase font-semibold">School Year</p><p className="font-bold text-gray-900">{schoolYear}</p></div>
                        </div>
                    </section>

                    <section className="mb-4">
                        <table className="w-full text-sm border-collapse">
                            <thead>
                                <tr className="bg-slate-100 border-b-2 border-slate-300">
                                    <th className="px-4 py-3 text-left text-xs font-semibold tracking-wider text-gray-800">Subject Code</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold tracking-wider w-3/5 text-gray-800">Description</th>
                                    <th className="px-4 py-3 text-center text-xs font-semibold tracking-wider w-1/12 text-gray-800">Unit(s)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {validSubjects.map((subject) => (
                                    <tr key={subject.code} className="border-b border-slate-200">
                                        <td className="px-4 py-2 font-mono text-gray-900">{subject.code}</td>
                                        <td className="px-4 py-2 text-gray-900">{subject.description}</td>
                                        <td className="px-4 py-2 text-center font-semibold text-gray-900">{subject.units}</td>
                                    </tr>
                                ))}
                                {Array.from({ length: Math.max(0, 8 - validSubjects.length) }).map((_, index) => (
                                    <tr key={`empty-${index}`} className="border-b border-slate-200 h-10">
                                        <td></td>
                                        <td></td>
                                        <td></td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot>
                                <tr className="bg-slate-100 font-bold">
                                    <td colSpan={2} className="px-4 py-2 text-right text-gray-800">TOTAL UNITS</td>
                                    <td className="px-4 py-2 text-center text-gray-800">{totalUnits}</td>
                                </tr>
                            </tfoot>
                        </table>
                    </section>
                    
                    <section className="mb-4 mt-6">
                        <h3 className="font-bold text-sm text-gray-800 tracking-wider">DEFICIENCIES (TO BE FILLED BY EVALUATOR)</h3>
                        <div className="min-h-[40px] bg-slate-50 border border-slate-200 rounded-lg p-2 mt-1">
                            {deficiencies.length > 0 ? (
                                <p className="text-gray-800 text-sm">{deficiencies.map(d => d.code).join(', ')}</p>
                            ) : (
                                <p className="text-gray-600 text-sm italic">None listed.</p>
                            )}
                        </div>
                    </section>

                    <section className="mb-8">
                        <h3 className="font-bold text-sm text-gray-800 tracking-wider">REMARKS:</h3>
                        <div className="min-h-[60px] bg-slate-50 border border-slate-200 rounded-lg p-2 mt-1">
                             <p className="text-gray-800 text-sm">{remarks || 'No remarks provided.'}</p>
                        </div>
                    </section>

                    <footer className="mt-16">
                        <div className="grid grid-cols-2 gap-x-8 gap-y-12 text-center text-sm">
                            <div>
                                <p className="border-t border-gray-400 pt-2">Signature of Student</p>
                            </div>
                             <div>
                                <p className="border-t border-gray-400 pt-2">Admission Officer / Date</p>
                            </div>
                            <div>
                                <p className="border-t border-gray-400 pt-2">Cashier / Date</p>
                            </div>
                             <div>
                                <p className="border-t border-gray-400 pt-2">Program Head / Date</p>
                            </div>
                             <div className="col-span-2 pt-4">
                                <p className="border-t border-gray-400 pt-2 max-w-xs mx-auto">Academic Head / Date</p>
                            </div>
                        </div>
                    </footer>
                </div>
            </div>
        </div>
    );
}

export default PrintPreviewModal;

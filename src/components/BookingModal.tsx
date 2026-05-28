import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Send } from 'lucide-react';
import { useState } from 'react';
import DatePicker from './DatePicker';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [step, setStep] = useState(1);

  const times = ["09:00 AM", "11:00 AM", "02:00 PM", "04:00 PM"];

  const handleNext = () => {
    if (step === 1 && selectedDate) setStep(2);
    else if (step === 2 && selectedTime) setStep(3);
  };

  const reset = () => {
    setSelectedDate(null);
    setSelectedTime(null);
    setStep(1);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-brand-bg border border-brand-border w-full max-w-xl relative overflow-hidden"
          >
            <button onClick={reset} className="absolute top-6 right-6 z-10 text-brand-muted hover:text-white transition-colors">
              <X size={20} />
            </button>

            <div className="p-8 md:p-12">
              <div className="flex items-center gap-4 mb-10 overflow-hidden">
                <div className={`text-[10px] font-black uppercase tracking-[0.3em] transition-colors ${step === 1 ? 'text-white' : 'text-brand-muted'}`}>01. Date</div>
                <div className="w-8 h-[1px] bg-brand-border" />
                <div className={`text-[10px] font-black uppercase tracking-[0.3em] transition-colors ${step === 2 ? 'text-white' : 'text-brand-muted'}`}>02. Time</div>
                <div className="w-8 h-[1px] bg-brand-border" />
                <div className={`text-[10px] font-black uppercase tracking-[0.3em] transition-colors ${step === 3 ? 'text-white' : 'text-brand-muted'}`}>03. Confirm</div>
              </div>

              {step === 1 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <h2 className="text-3xl font-black uppercase tracking-tight mb-8">Select a Date</h2>
                  <DatePicker onSelect={setSelectedDate} />
                  <button 
                    disabled={!selectedDate}
                    onClick={handleNext}
                    className="mt-8 w-full py-4 bg-white text-black font-black uppercase tracking-widest text-xs disabled:opacity-30 transition-all hover:bg-zinc-200"
                  >
                    Select Time
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <h2 className="text-3xl font-black uppercase tracking-tight mb-8">Select a slot</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {times.map(t => (
                      <button 
                        key={t}
                        onClick={() => setSelectedTime(t)}
                        className={`py-4 border text-[10px] font-black uppercase tracking-widest transition-all
                          ${selectedTime === t ? 'bg-white text-black border-white' : 'border-brand-border text-brand-muted hover:border-white'}
                        `}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-4 mt-8">
                    <button onClick={() => setStep(1)} className="flex-1 py-4 border border-brand-border font-black uppercase tracking-widest text-[10px] hover:bg-white/5">Back</button>
                    <button 
                      disabled={!selectedTime}
                      onClick={handleNext}
                      className="flex-1 py-4 bg-white text-black font-black uppercase tracking-widest text-[10px] disabled:opacity-30 hover:bg-zinc-200"
                    >
                      Confirm Booking
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
                  <div className="w-20 h-20 bg-white/5 border border-brand-border rounded-full flex items-center justify-center mx-auto mb-10">
                    <Calendar className="text-white" size={32} />
                  </div>
                  <h2 className="text-3xl font-black uppercase tracking-tight mb-4 text-white">Consultation Requested</h2>
                  <p className="text-brand-muted text-sm uppercase font-bold tracking-widest mb-10 leading-relaxed">
                    {selectedDate?.toLocaleDateString()} — {selectedTime}<br/>
                    We will review and confirm via email.
                  </p>
                  <button onClick={reset} className="w-full py-4 bg-white text-black font-black uppercase tracking-widest text-[10px] hover:bg-zinc-200">
                    Close
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

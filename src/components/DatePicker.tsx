import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface DatePickerProps {
  onSelect: (date: Date) => void;
}

export default function DatePicker({ onSelect }: DatePickerProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const handleDateClick = (day: number) => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(newDate);
    onSelect(newDate);
  };

  const days = Array.from({ length: daysInMonth(currentDate.getFullYear(), currentDate.getMonth()) }, (_, i) => i + 1);
  const padding = Array.from({ length: firstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth()) }, (_, i) => i);

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  return (
    <div className="w-full bg-black/40 border border-brand-border p-6">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-xs font-black uppercase tracking-[0.4em] text-white">
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h3>
        <div className="flex gap-4">
          <button onClick={handlePrevMonth} className="hover:text-brand-muted transition-colors"><ChevronLeft size={16} /></button>
          <button onClick={handleNextMonth} className="hover:text-brand-muted transition-colors"><ChevronRight size={16} /></button>
        </div>
      </div>
      
      <div className="grid grid-cols-7 gap-y-2 mb-4">
        {["S", "M", "T", "W", "T", "F", "S"].map(day => (
          <div key={day} className="text-[10px] font-black text-brand-muted text-center py-2">{day}</div>
        ))}
        {padding.map(i => <div key={`p-${i}`} className="p-2" />)}
        {days.map(day => {
          const isSelected = selectedDate?.getDate() === day && selectedDate?.getMonth() === currentDate.getMonth() && selectedDate?.getFullYear() === currentDate.getFullYear();
          const isToday = new Date().getDate() === day && new Date().getMonth() === currentDate.getMonth() && new Date().getFullYear() === currentDate.getFullYear();
          
          return (
            <button
              key={day}
              onClick={() => handleDateClick(day)}
              className={`text-xs font-bold w-full aspect-square flex items-center justify-center transition-all border
                ${isSelected ? 'bg-white text-black border-white' : 'hover:border-white border-transparent'}
                ${isToday && !isSelected ? 'text-white border-white/20' : ''}
              `}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

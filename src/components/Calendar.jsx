import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addDays, startOfWeek, addWeeks, subWeeks, isSameDay, isToday, isBefore, startOfDay } from 'date-fns';

const Calendar = ({ selectedDate, onSelectDate, barber }) => {
  const [currentWeek, setCurrentWeek] = useState(startOfWeek(new Date(), { weekStartsOn: 0 }));

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(currentWeek, i));

  const goToPreviousWeek = () => {
    setCurrentWeek(subWeeks(currentWeek, 1));
  };

  const goToNextWeek = () => {
    setCurrentWeek(addWeeks(currentWeek, 1));
  };

  const isDateAvailable = (date) => {
    if (!barber) return true;
    
    const dayName = format(date, 'EEEE').toLowerCase();
    const workingHours = barber.workingHours[dayName];
    
    return workingHours && !workingHours.closed;
  };

  const isPastDate = (date) => {
    return isBefore(date, startOfDay(new Date()));
  };

  return (
    <div className="card">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-display font-bold text-white">
          Select Date
        </h3>
        <div className="flex items-center space-x-2">
          <button
            onClick={goToPreviousWeek}
            className="p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-barber-gold" />
          </button>
          <span className="text-gray-300 font-medium px-4">
            {format(currentWeek, 'MMMM yyyy')}
          </span>
          <button
            onClick={goToNextWeek}
            className="p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-barber-gold" />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {weekDays.map((date) => {
          const available = isDateAvailable(date);
          const past = isPastDate(date);
          const selected = selectedDate && isSameDay(date, selectedDate);
          const today = isToday(date);
          const disabled = !available || past;

          return (
            <motion.button
              key={date.toString()}
              whileHover={!disabled ? { scale: 1.05 } : {}}
              whileTap={!disabled ? { scale: 0.95 } : {}}
              onClick={() => !disabled && onSelectDate(date)}
              disabled={disabled}
              className={`
                relative p-4 rounded-lg text-center transition-all duration-300
                ${disabled ? 'opacity-40 cursor-not-allowed bg-gray-800/30' : 'cursor-pointer'}
                ${selected ? 'bg-barber-gold text-barber-black shadow-gold' : 'bg-gray-800/50 hover:bg-gray-700/50'}
                ${today && !selected ? 'ring-2 ring-barber-gold/50' : ''}
              `}
            >
              <div className={`text-xs mb-1 ${selected ? 'text-barber-black' : 'text-gray-400'}`}>
                {format(date, 'EEE')}
              </div>
              <div className={`text-lg font-bold ${selected ? 'text-barber-black' : 'text-white'}`}>
                {format(date, 'd')}
              </div>
              {today && !selected && (
                <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-barber-gold rounded-full" />
              )}
              {!available && !past && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs text-red-400">Closed</span>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center space-x-6 mt-6 text-sm text-gray-400">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-barber-gold" />
          <span>Selected</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full ring-2 ring-barber-gold/50" />
          <span>Today</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-gray-800/50" />
          <span>Available</span>
        </div>
      </div>
    </div>
  );
};

export default Calendar;

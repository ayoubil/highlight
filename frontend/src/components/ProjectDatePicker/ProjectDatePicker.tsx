import React from 'react';
import { DatePicker } from '@highlight-run/ui';
import { useState } from 'react';

interface ProjectDatePickerProps {
  value: Date | null;
  onChange: (date: Date | null) => void;
  placeholder?: string;
  disabled?: boolean;
}

const ProjectDatePicker: React.FC<ProjectDatePickerProps> = ({
  value,
  onChange,
  placeholder = 'Select a date',
  disabled = false,
}) => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(value);

  const handleDateChange = (date: Date | null) => {
    setSelectedDate(date);
    onChange(date);
  };

  return (
    <DatePicker
      value={selectedDate}
      onChange={handleDateChange}
      placeholder={placeholder}
      disabled={disabled}
    />
  );
};

export default ProjectDatePicker;

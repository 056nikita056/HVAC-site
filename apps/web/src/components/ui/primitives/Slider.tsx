'use client';

import { useState } from 'react';

interface SliderProps {
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: [number, number];
  onChange?: (value: [number, number]) => void;
  label?: string;
  className?: string;
}

export function Slider({
  min = 0,
  max = 100,
  step = 1,
  defaultValue = [0, 100],
  onChange,
  label,
  className = '',
}: SliderProps) {
  const [values, setValues] = useState(defaultValue);

  const handleChange = (index: 0 | 1, newValue: number) => {
    const newValues: [number, number] = [...values] as [number, number];
    newValues[index] = newValue;

    if (index === 0 && newValues[0] > newValues[1]) {
      newValues[0] = newValues[1];
    }
    if (index === 1 && newValues[1] < newValues[0]) {
      newValues[1] = newValues[0];
    }

    setValues(newValues);
    onChange?.(newValues);
  };

  const getPercentage = (value: number) => ((value - min) / (max - min)) * 100;

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block mb-3 text-[14px] font-medium text-[var(--text-primary)]">
          {label}
        </label>
      )}
      <div className="relative h-2 bg-[var(--border-color)] rounded-full">
        <div
          className="absolute h-full bg-[var(--primary-brand)] rounded-full"
          style={{
            left: `${getPercentage(values[0])}%`,
            right: `${100 - getPercentage(values[1])}%`,
          }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={values[0]}
          onChange={(e) => handleChange(0, Number(e.target.value))}
          className="slider-thumb absolute w-full h-2 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[var(--primary-brand)] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[var(--primary-brand)] [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:shadow-md"
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={values[1]}
          onChange={(e) => handleChange(1, Number(e.target.value))}
          className="slider-thumb absolute w-full h-2 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[var(--primary-brand)] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[var(--primary-brand)] [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:shadow-md"
        />
      </div>
      <div className="flex justify-between mt-2 text-[12px] text-[var(--text-muted)]">
        <span>{values[0]}</span>
        <span>{values[1]}</span>
      </div>
    </div>
  );
}

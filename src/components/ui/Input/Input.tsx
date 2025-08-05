import React, { forwardRef, ChangeEvent, FocusEvent } from 'react';
import styles from './Input.module.scss';

interface InputProps {
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  disabled?: boolean;
  className?: string;
  label?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ 
    type = 'text', 
    placeholder, 
    value, 
    onChange, 
    onBlur,
    error, 
    disabled = false,
    className = '',
    label,
    ...props 
  }, ref) => {
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      onChange(e.target.value);
    };

    const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
      onBlur?.();
    };

    const inputClasses = [
      styles.input,
      error ? styles.error : '',
      disabled ? styles.disabled : '',
      className
    ].filter(Boolean).join(' ');

    return (
      <div className={styles.container}>
        {label && (
          <label className={styles.label}>
            {label}
          </label>
        )}
        <input
          ref={ref}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={disabled}
          className={inputClasses}
          {...props}
        />
        {error && (
          <span className={styles.errorMessage}>
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

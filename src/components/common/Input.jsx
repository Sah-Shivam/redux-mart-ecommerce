import React, { forwardRef } from 'react';

const Input = forwardRef(({
  label,
  type = 'text',
  error,
  placeholder,
  name,
  className = '',
  icon: Icon,
  required = false,
  ...props
}, ref) => {
  return (
    <div className="w-full mb-4">
      {label && (
        <label
          htmlFor={name}
          className="block text-xs font-semibold uppercase tracking-wider text-gray-650 dark:text-gray-400 mb-1.5"
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative rounded-lg shadow-sm">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 dark:text-gray-555">
            <Icon className="h-5 w-5" />
          </div>
        )}
        <input
          ref={ref}
          type={type}
          name={name}
          id={name}
          placeholder={placeholder}
          className={`
            block w-full rounded-lg border text-sm transition-all duration-200
            ${Icon ? 'pl-11' : 'pl-4'} pr-4 py-3
            bg-white dark:bg-dark-card text-gray-900 dark:text-gray-100
            ${error 
              ? 'border-red-500 focus:ring-red-400 focus:border-red-500' 
              : 'border-gray-250 dark:border-dark-border focus:ring-blue-500 focus:border-blue-500 focus:ring-2'
            }
            placeholder-gray-400 dark:placeholder-gray-600
            focus:outline-none
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1 text-xs text-red-550 dark:text-red-400 font-medium animate-fadeIn">
          {error.message || error}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default React.memo(Input);

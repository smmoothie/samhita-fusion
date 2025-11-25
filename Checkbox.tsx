import React, { useId } from 'react';

interface CheckboxProps {
  checked?: boolean;
  onChange?: () => void;
  label?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ checked, onChange, label }) => {
  const id = useId();
  
  return (
    <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
      <style>{`
        .check-container {
          position: relative;
          display: inline-block;
          width: 18px;
          height: 18px;
        }
        
        /* Hide default checkbox */
        .check-container input {
          display: none;
        }

        .check-label {
          cursor: pointer;
          position: relative;
          margin: auto;
          width: 18px;
          height: 18px;
          -webkit-tap-highlight-color: transparent;
          transform: translate3d(0, 0, 0);
          display: block;
        }

        .check-label:before {
          content: "";
          position: absolute;
          top: -15px;
          left: -15px;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(5, 150, 105, 0.1); /* Theme Emerald with opacity */
          opacity: 0;
          transition: opacity 0.2s ease;
        }

        .check-label svg {
          position: relative;
          z-index: 1;
          fill: none;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke: #c8ccd4; /* Default Gray */
          stroke-width: 1.5;
          transform: translate3d(0, 0, 0);
          transition: all 0.2s ease;
        }
        
        /* Dark mode default stroke */
        :global(.dark) .check-label svg {
          stroke: #64748b; 
        }

        .check-label svg path {
          stroke-dasharray: 60;
          stroke-dashoffset: 0;
        }

        .check-label svg polyline {
          stroke-dasharray: 22;
          stroke-dashoffset: 66;
        }

        .check-label:hover:before {
          opacity: 1;
        }

        .check-label:hover svg {
          stroke: #059669; /* Theme Emerald */
        }
        :global(.dark) .check-label:hover svg {
           stroke: #34d399; /* Lighter Emerald for dark mode */
        }

        /* Checked State */
        .check-container input:checked + .check-label svg {
          stroke: #059669; /* Theme Emerald */
        }
        :global(.dark) .check-container input:checked + .check-label svg {
           stroke: #34d399;
        }

        .check-container input:checked + .check-label svg path {
          stroke-dashoffset: 60;
          transition: all 0.3s linear;
        }

        .check-container input:checked + .check-label svg polyline {
          stroke-dashoffset: 42;
          transition: all 0.2s linear;
          transition-delay: 0.15s;
        }
      `}</style>
      
      <div className="check-container">
        <input 
            type="checkbox" 
            id={id} 
            checked={checked} 
            onChange={onChange} 
        />
        <label htmlFor={id} className="check-label">
          <svg width="18px" height="18px" viewBox="0 0 18 18">
            <path d="M1,9 L1,3.5 C1,2 2,1 3.5,1 L14.5,1 C16,1 17,2 17,3.5 L17,14.5 C17,16 16,17 14.5,17 L3.5,17 C2,17 1,16 1,14.5 L1,9 Z" />
            <polyline points="1 9 7 14 15 4" />
          </svg>
        </label>
      </div>

      {label && (
        <span 
            className="text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer select-none"
            onClick={onChange}
        >
            {label}
        </span>
      )}
    </div>
  );
}

export default Checkbox;
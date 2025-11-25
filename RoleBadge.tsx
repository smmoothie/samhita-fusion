import React from 'react';

interface RoleBadgeProps {
  text: string;
}

const RoleBadge: React.FC<RoleBadgeProps> = ({ text }) => {
  return (
    <div className="relative inline-block ml-2">
      <style>{`
        .btn-shine {
          /* Removing absolute positioning to fit in navbar flow */
          padding: 0;
          color: #fff;
          background: linear-gradient(to right, #9f9f9f 0, #fff 10%, #868686 20%);
          background-position: 0;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shine 3s infinite linear;
          animation-fill-mode: forwards;
          -webkit-text-size-adjust: none;
          font-weight: 600;
          font-size: 12px; /* Adjusted to match previous text size */
          text-decoration: none;
          white-space: nowrap;
          font-family: "Poppins", sans-serif;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        @-moz-keyframes shine {
          0% { background-position: 0; }
          60% { background-position: 180px; }
          100% { background-position: 180px; }
        }
        @-webkit-keyframes shine {
          0% { background-position: 0; }
          60% { background-position: 180px; }
          100% { background-position: 180px; }
        }
        @-o-keyframes shine {
          0% { background-position: 0; }
          60% { background-position: 180px; }
          100% { background-position: 180px; }
        }
        @keyframes shine {
          0% { background-position: 0; }
          60% { background-position: 180px; }
          100% { background-position: 180px; }
        }
      `}</style>
      <span className="btn-shine">{text}</span>
    </div>
  );
}

export default RoleBadge;
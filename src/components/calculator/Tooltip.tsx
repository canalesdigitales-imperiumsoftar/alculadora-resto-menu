import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FaInfoCircle } from 'react-icons/fa';

interface Props {
  content: string;
  children?: React.ReactNode;
}

export const Tooltip = ({ content, children }: Props) => {
  const [isVisible, setIsVisible] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);

  const updatePosition = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setCoords({
        top: rect.top - 8, // 8px de espacio
        left: rect.left + rect.width / 2
      });
    }
  };

  const handleMouseEnter = () => {
    updatePosition();
    setIsVisible(true);
  };

  useEffect(() => {
    if (isVisible) {
      window.addEventListener('scroll', updatePosition, true);
      window.addEventListener('resize', updatePosition);
      return () => {
        window.removeEventListener('scroll', updatePosition, true);
        window.removeEventListener('resize', updatePosition);
      };
    }
  }, [isVisible]);

  return (
    <>
      <div className="relative inline-flex items-center gap-1 group" ref={triggerRef}>
        {children}
        <div 
          className="cursor-help text-slate-500 hover:text-cyan-400 transition-colors"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={() => setIsVisible(false)}
        >
          <FaInfoCircle size={14} />
        </div>
      </div>
      
      {isVisible && createPortal(
        <div 
          className="fixed z-[9999] w-64 p-3 bg-slate-800 border border-slate-700 rounded-lg shadow-xl text-xs text-slate-300 leading-relaxed text-center pointer-events-none"
          style={{ 
            top: coords.top, 
            left: coords.left,
            transform: 'translate(-50%, -100%)'
          }}
        >
          {content}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-800"></div>
        </div>,
        document.body
      )}
    </>
  );
};

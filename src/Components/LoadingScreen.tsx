import { useState, useEffect } from 'react';
import './LoadingScreen.css';

interface LoadingScreenProps {
  isDataLoaded: boolean; 
  onFinished: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ isDataLoaded, onFinished }) => {
  const [progress, setProgress] = useState<number>(0);
  const [isFading, setIsFading] = useState<boolean>(false);

  useEffect(() => {
    if (isDataLoaded) {
      setProgress(100);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return 90; 
        return prev + 2; 
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isDataLoaded]); 

  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(() => {
        setIsFading(true);
        setTimeout(onFinished, 800);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [progress, onFinished]);

  return (
    <div className={`loading-overlay ${isFading ? 'fade-out' : ''}`}>
      <div className="loader-content">
        <div className="monitor-frame">
          <div className="medical-cross"></div>
          <svg className="ekg-svg" viewBox="0 0 100 40">
            <polyline 
              className="ekg-line" 
              points="0,20 20,20 30,5 45,35 55,20 100,20" 
            />
          </svg>
        </div>

        <div className="status-container">
          <p className="status-text">
            {progress < 100 ? 'Loading...   ' : 'Selesai'}
          </p>
          <div className="progress-track">
            {/* CSS Transition pada width akan membuat lompatan ke 100% terlihat smooth */}
            <div 
              className="progress-fill" 
              style={{ width: `${progress}%`, transition: 'width 0.3s ease-out' }} 
            ></div>
          </div>
          <span className="percentage">{progress}%</span>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
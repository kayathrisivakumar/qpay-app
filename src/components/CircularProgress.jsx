import React from 'react';

const CircularProgress = ({ percentage }) => {
  const circleWidth = 154;
  const radius = 65;
  const dashArray = radius * Math.PI * 2;
  const dashOffset = dashArray - (dashArray * percentage) / 100;

  return (
    <div className="qp_circular_progress">
      <svg width={circleWidth} height={circleWidth} viewBox={`0 0 ${circleWidth} ${circleWidth}`}>
        <circle
          cx={circleWidth/2}
          cy={circleWidth/2}
          strokeWidth="20"
          r={radius}
          className="qp_circle_background"
        />
        <circle
          cx={circleWidth/2}
          cy={circleWidth/2}
          strokeWidth="20"
          r={radius}
          className="qp_circle_progress"
          style={{
            strokeDasharray: dashArray,
            strokeDashoffset: dashOffset
          }}
          transform={`rotate(-90 ${circleWidth/2} ${circleWidth/2})`}
        />
      </svg>
      <div className="qp_percentage">
        {percentage}%
      </div>
    </div>
  );
};

export default CircularProgress;
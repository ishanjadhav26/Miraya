import React from 'react';

export default function AnimatedSpiral() {
  return (
    <div style={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(calc(-50% - 40px), -50%)',
      width: '110vw',
      height: '110vh',
      zIndex: 0,
    }}>
      <svg
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        <defs>
          <filter id="inkFlow" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.009 0.009"
              numOctaves="4"
              seed="5"
              result="rawNoise"
            />
            <feOffset in="rawNoise" result="noise">
              <animate attributeName="dx" values="0; -45; -90; -45; 0; 45; 90; 45; 0" dur="10s" repeatCount="indefinite" calcMode="linear" />
              <animate attributeName="dy" values="-90; -45; 0; 45; 90; 45; 0; -45; -90" dur="10s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        <image
          href="/assets/spiral-lines.png"
          x="0"
          y="0"
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMid slice"
          filter="url(#inkFlow)"
          style={{ mixBlendMode: 'multiply', opacity: 0.9 }}
        />
      </svg>
    </div>
  );
}

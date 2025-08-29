import React from "react";
import Spline from '@splinetool/react-spline';

const SplineBackground = () => {
  return (
    <div className="w-full h-full relative">
      <Spline 
        scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode"
        style={{
          width: "100%",
          height: "100%",
          background: "transparent"
        }}
      />
    </div>
  );
};

export default SplineBackground;
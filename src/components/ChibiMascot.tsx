import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export type SportType = 'basketball' | 'football' | 'cricket' | 'badminton' | 'volleyball' | 'table_tennis';

interface ChibiMascotProps {
  type: SportType;
  frame?: 1 | 2;
  interactive?: boolean;
  className?: string;
  size?: number;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export const ChibiMascot: React.FC<ChibiMascotProps> = ({
  type,
  frame: propFrame,
  interactive = true,
  className = '',
  size = 130,
  onClick,
  style,
}) => {
  const [internalFrame, setInternalFrame] = useState<1 | 2>(1);
  const activeFrame = propFrame !== undefined ? propFrame : internalFrame;
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [type]);

  const handlePointerDown = () => {
    if (interactive && propFrame === undefined) {
      setInternalFrame(2);
    }
  };

  const handlePointerUp = () => {
    if (interactive && propFrame === undefined) {
      setInternalFrame(1);
    }
  };

  const handleToggle = () => {
    if (onClick) {
      onClick();
    }
  };

  // Base Colors - Premium hand-drawn editorial palette
  const outline = "#111111";
  const skin = "#FFF0E6"; // Softer cream/pale peach hand-drawn skin tone
  const cheek = "#FFA1A1"; // Sweet pink cheek blush
  const hair = "#111111"; // True black hair
  const shirt = "#111111"; // Sleek monochrome jerseys
  const pants = "#FAF8F4"; // Crisp monochrome cream shorts
  const shoes = "#111111";

  // Common Head component with soft chubby rounded cheeks and organic hand-drawn hair strands
  const renderHead = (hasCap = false, capColor = "#111111", capBackwards = false) => (
    <g>
      {/* Head shape (Soft, organic baby-cheeked chubby face path) */}
      <path
        d="M 31,45 C 31,29 41,22 60,22 C 79,22 89,29 89,45 C 89,59 78,65 60,65 C 42,65 31,59 31,45 Z"
        fill={skin}
        stroke={outline}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* Cheek blush */}
      <ellipse cx="38" cy="51" rx="6" ry="3.5" fill={cheek} opacity="0.75" />
      <ellipse cx="82" cy="51" rx="6" ry="3.5" fill={cheek} opacity="0.75" />
      
      {/* Organic messy hair strands overlay */}
      <path
        d="M 29,39 C 27,24 37,14 52,17 C 59,10 73,12 81,19 C 89,12 96,23 91,39 C 85,33 83,35 81,33 C 73,26 65,26 59,32 C 53,26 43,26 37,32 C 33,34 31,32 29,39 Z"
        fill={hair}
        stroke={outline}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      
      {/* Hand-drawn strand details */}
      <path d="M 46,26 L 49,33" stroke={outline} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 72,26 L 70,33" stroke={outline} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 59,21 L 59,28" stroke={outline} strokeWidth="2.2" strokeLinecap="round" />

      {/* Cap if any */}
      {hasCap && (
        <g>
          {!capBackwards ? (
            <>
              {/* Cap dome */}
              <path d="M 33,31 C 33,14 87,14 87,31 Z" fill={capColor} stroke={outline} strokeWidth="3.2" strokeLinejoin="round" />
              {/* Cap visor */}
              <path d="M 76,28 C 86,28 97,33 101,38 L 80,33" fill={capColor} stroke={outline} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            </>
          ) : (
            <>
              {/* Cap dome */}
              <path d="M 33,31 C 33,14 87,14 87,31 Z" fill={capColor} stroke={outline} strokeWidth="3.2" strokeLinejoin="round" />
              {/* Backwards visor */}
              <path d="M 44,28 C 34,28 23,33 19,38 L 40,33" fill={capColor} stroke={outline} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            </>
          )}
        </g>
      )}

      {/* Expressive shiny eyes */}
      <circle cx="47" cy="46" r="4.8" fill={outline} />
      <circle cx="73" cy="46" r="4.8" fill={outline} />
      <circle cx="49.2" cy="44" r="1.6" fill="#FFFFFF" />
      <circle cx="75.2" cy="44" r="1.6" fill="#FFFFFF" />

      {/* Cute little hand-drawn smile */}
      <path d="M 56,53 Q 60,57 64,53" fill="none" stroke={outline} strokeWidth="3.2" strokeLinecap="round" />
    </g>
  );

  return (
    <motion.div
      className={`relative inline-block select-none cursor-pointer ${className}`}
      style={{ width: size, height: size, ...style }}
      whileHover={{ y: -6, scale: 1.03 }}
      whileTap={{ scale: 0.95 }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onClick={handleToggle}
    >
      {!imageError ? (
        <motion.div 
          className="w-full h-full flex items-center justify-center relative"
          style={{
            WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 98%)',
            maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 98%)',
          }}
          animate={activeFrame === 2 ? {
            scale: 1.03,
            scaleX: 1.06,
            scaleY: 0.94,
          } : {
            scale: 1,
            scaleX: 1,
            scaleY: 1,
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <motion.img
            src={`/chibis/${type.replace(/_/g, '-')}-idle.png`}
            alt={`${type} idle mascot`}
            className="w-full h-full object-contain select-none pointer-events-none absolute inset-0 mix-blend-multiply"
            animate={{
              opacity: activeFrame === 1 ? 1 : 0,
            }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            onError={() => {
              setImageError(true);
            }}
            referrerPolicy="no-referrer"
          />
          <motion.img
            src={`/chibis/${type.replace(/_/g, '-')}-action.png`}
            alt={`${type} action mascot`}
            className="w-full h-full object-contain select-none pointer-events-none absolute inset-0 mix-blend-multiply"
            animate={{
              opacity: activeFrame === 2 ? 1 : 0,
            }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            onError={() => {
              setImageError(true);
            }}
            referrerPolicy="no-referrer"
          />
        </motion.div>
      ) : (
        <svg
          viewBox="0 0 120 120"
          width="100%"
          height="100%"
          className="overflow-visible"
          id={`chibi-${type}`}
        >
        {/* Shadow base */}
        <ellipse cx="60" cy="112" rx="26" ry="5" fill="#DDD9D2" opacity="0.8" />

        {type === 'basketball' && (
          <g>
            {/* Body */}
            <rect x="44" y="64" width="32" height="28" rx="8" fill={shirt} stroke={outline} strokeWidth="3" />
            {/* Number 2 on shirt */}
            <text x="60" y="82" fill="#FAF8F4" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="Space Grotesk">8</text>
            
            {/* Legs */}
            <rect x="47" y="92" width="8" height="14" rx="3" fill={pants} stroke={outline} strokeWidth="3" />
            <rect x="65" y="92" width="8" height="14" rx="3" fill={pants} stroke={outline} strokeWidth="3" />
            {/* Shoes */}
            <ellipse cx="51" cy="107" rx="6" ry="4" fill={shoes} stroke={outline} strokeWidth="3" />
            <ellipse cx="69" cy="107" rx="6" ry="4" fill={shoes} stroke={outline} strokeWidth="3" />

            {renderHead(true, "#111111", true)}

            {/* Arms & Basketball Frame specific */}
            {activeFrame === 1 ? (
              <g>
                {/* Arm holding basketball */}
                <path d="M36 72 Q25 74, 20 84" fill="none" stroke={outline} strokeWidth="6" strokeLinecap="round" />
                <path d="M36 72 Q25 74, 20 84" fill="none" stroke={skin} strokeWidth="3.5" strokeLinecap="round" />
                
                {/* Basketball under arm */}
                <circle cx="18" cy="88" r="11" fill="#E07A5F" stroke={outline} strokeWidth="3" />
                {/* Basketball lines */}
                <path d="M9 85 Q18 88, 27 85 M12 79 Q18 88, 22 97 M7 88 L29 88" fill="none" stroke={outline} strokeWidth="2.5" />
                
                {/* Left arm waving */}
                <path d="M76 70 Q90 62, 94 50" fill="none" stroke={outline} strokeWidth="6" strokeLinecap="round" />
                <path d="M76 70 Q90 62, 94 50" fill="none" stroke={skin} strokeWidth="3.5" strokeLinecap="round" />
              </g>
            ) : (
              <g>
                {/* Arm dribbling */}
                <path d="M36 72 Q20 62, 14 74" fill="none" stroke={outline} strokeWidth="6" strokeLinecap="round" />
                <path d="M36 72 Q20 62, 14 74" fill="none" stroke={skin} strokeWidth="3.5" strokeLinecap="round" />

                {/* Left arm balancing */}
                <path d="M76 70 Q85 75, 92 78" fill="none" stroke={outline} strokeWidth="6" strokeLinecap="round" />
                <path d="M76 70 Q85 75, 92 78" fill="none" stroke={skin} strokeWidth="3.5" strokeLinecap="round" />

                {/* Dribbling Basketball on the ground */}
                <motion.g
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
                >
                  <circle cx="12" cy="100" r="10" fill="#E07A5F" stroke={outline} strokeWidth="3" />
                  <path d="M4 98 Q12 100, 20 98 M6 92 Q12 100, 16 108" fill="none" stroke={outline} strokeWidth="2" />
                  {/* Motion indicator lines */}
                  <path d="M6 112 Q12 110, 18 112" fill="none" stroke={outline} strokeWidth="1.5" strokeLinecap="round" />
                </motion.g>
              </g>
            )}
          </g>
        )}

        {type === 'football' && (
          <g>
            {/* Body */}
            <rect x="44" y="64" width="32" height="28" rx="8" fill={shirt} stroke={outline} strokeWidth="3" />
            <text x="60" y="82" fill="#FAF8F4" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="Space Grotesk">10</text>
            
            {/* Legs */}
            {activeFrame === 1 ? (
              <g>
                <rect x="46" y="92" width="8" height="14" rx="3" fill={pants} stroke={outline} strokeWidth="3" />
                <rect x="66" y="92" width="8" height="14" rx="3" fill={pants} stroke={outline} strokeWidth="3" />
                <ellipse cx="50" cy="107" rx="6" ry="4" fill={shoes} stroke={outline} strokeWidth="3" />
                <ellipse cx="70" cy="107" rx="6" ry="4" fill={shoes} stroke={outline} strokeWidth="3" />
              </g>
            ) : (
              <g>
                {/* Left leg straight, right leg kicking up */}
                <rect x="44" y="92" width="8" height="14" rx="3" fill={pants} stroke={outline} strokeWidth="3" />
                <ellipse cx="48" cy="107" rx="6" ry="4" fill={shoes} stroke={outline} strokeWidth="3" />
                
                {/* Kicking leg */}
                <path d="M68 90 Q82 92, 88 84" fill="none" stroke={outline} strokeWidth="8" strokeLinecap="round" />
                <path d="M68 90 Q82 92, 88 84" fill={pants} stroke={outline} strokeWidth="3" strokeLinecap="round" />
                <ellipse cx="88" cy="82" rx="5" ry="7" fill={shoes} transform="rotate(30 88 82)" stroke={outline} strokeWidth="3" />
              </g>
            )}

            {renderHead(false)}

            {/* Arms & Soccer Ball */}
            {activeFrame === 1 ? (
              <g>
                {/* Arms on sides */}
                <path d="M42 70 Q30 75, 34 85" fill="none" stroke={outline} strokeWidth="5.5" strokeLinecap="round" />
                <path d="M78 70 Q90 75, 86 85" fill="none" stroke={outline} strokeWidth="5.5" strokeLinecap="round" />
                
                {/* Soccer ball on ground */}
                <circle cx="95" cy="100" r="10" fill="#FAF8F4" stroke={outline} strokeWidth="3" />
                <path d="M95 90 L95 110 M85 100 L105 100 M88 93 L102 107 M88 107 L102 93" fill="none" stroke={outline} strokeWidth="1.5" />
                <circle cx="95" cy="100" r="3" fill="#111111" />
              </g>
            ) : (
              <g>
                {/* Flailing arms */}
                <path d="M42 70 Q28 62, 24 50" fill="none" stroke={outline} strokeWidth="5.5" strokeLinecap="round" />
                <path d="M78 70 Q94 62, 98 50" fill="none" stroke={outline} strokeWidth="5.5" strokeLinecap="round" />

                {/* Flying soccer ball */}
                <motion.g
                  animate={{ x: [0, 15], y: [0, -15] }}
                  transition={{ duration: 0.4, repeat: Infinity, repeatType: "reverse" }}
                >
                  <circle cx="106" cy="74" r="9" fill="#FAF8F4" stroke={outline} strokeWidth="3" />
                  <path d="M106 65 L106 83 M97 74 L115 74 M100 68 L112 80" stroke={outline} strokeWidth="1.5" />
                  {/* Speed swoosh */}
                  <path d="M88 88 C94 82, 97 80, 99 80" fill="none" stroke={outline} strokeWidth="2" strokeLinecap="round" />
                  <path d="M92 92 C96 88, 98 87, 100 87" fill="none" stroke={outline} strokeWidth="1.5" strokeLinecap="round" />
                </motion.g>
              </g>
            )}
          </g>
        )}

        {type === 'cricket' && (
          <g>
            {/* Body */}
            <rect x="44" y="64" width="32" height="28" rx="8" fill={shirt} stroke={outline} strokeWidth="3" />
            
            {/* Legs with batting pads */}
            <rect x="46" y="92" width="10" height="15" rx="2" fill="#FFFFFF" stroke={outline} strokeWidth="3" />
            <rect x="64" y="92" width="10" height="15" rx="2" fill="#FFFFFF" stroke={outline} strokeWidth="3" />
            {/* Pad lines */}
            <line x1="51" y1="92" x2="51" y2="107" stroke={outline} strokeWidth="1.5" />
            <line x1="69" y1="92" x2="69" y2="107" stroke={outline} strokeWidth="1.5" />
            
            <ellipse cx="51" cy="107" rx="6" ry="4" fill={shoes} stroke={outline} strokeWidth="3" />
            <ellipse cx="69" cy="107" rx="6" ry="4" fill={shoes} stroke={outline} strokeWidth="3" />

            {/* Helmet / Cap */}
            {renderHead(true, "#335C67", false)}

            {/* Arms and Cricket Bat */}
            {activeFrame === 1 ? (
              <g>
                {/* Holding bat in defense/ready position */}
                <path d="M42 75 Q32 80, 28 88" fill="none" stroke={outline} strokeWidth="6.5" strokeLinecap="round" />
                <path d="M42 75 Q32 80, 28 88" fill="none" stroke={skin} strokeWidth="3.5" strokeLinecap="round" />
                <path d="M78 75 Q70 82, 65 92" fill="none" stroke={outline} strokeWidth="6.5" strokeLinecap="round" />
                <path d="M78 75 Q70 82, 65 92" fill="none" stroke={skin} strokeWidth="3.5" strokeLinecap="round" />

                {/* Vertical Cricket Bat */}
                <g transform="translate(18, 55) rotate(15)">
                  <rect x="0" y="10" width="7" height="30" rx="1.5" fill="#D4A373" stroke={outline} strokeWidth="2.5" />
                  <rect x="2" y="0" width="3" height="10" fill="#E76F51" stroke={outline} strokeWidth="2" />
                </g>
              </g>
            ) : (
              <g>
                {/* Big swing swing arm */}
                <path d="M42 75 Q60 85, 82 85" fill="none" stroke={outline} strokeWidth="6.5" strokeLinecap="round" />
                <path d="M42 75 Q60 85, 82 85" fill="none" stroke={skin} strokeWidth="3.5" strokeLinecap="round" />

                {/* Bat swung flat/horizontally */}
                <g transform="translate(75, 78) rotate(75)">
                  <rect x="-3" y="10" width="7" height="30" rx="1.5" fill="#D4A373" stroke={outline} strokeWidth="2.5" />
                  <rect x="-1" y="0" width="3" height="10" fill="#E76F51" stroke={outline} strokeWidth="2" />
                </g>

                {/* Flying red leather ball */}
                <motion.g
                  animate={{ x: [-5, -45], y: [15, -15] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                >
                  <circle cx="20" cy="50" r="4.5" fill="#E63946" stroke={outline} strokeWidth="2" />
                  {/* Swoosh */}
                  <path d="M30 55 C26 53, 24 51, 22 51" fill="none" stroke={outline} strokeWidth="1.5" strokeLinecap="round" />
                </motion.g>
              </g>
            )}
          </g>
        )}

        {type === 'badminton' && (
          <g>
            {/* Body */}
            <rect x="44" y="64" width="32" height="28" rx="8" fill={shirt} stroke={outline} strokeWidth="3" />
            
            {/* Legs */}
            <rect x="47" y="92" width="8" height="14" rx="3" fill={pants} stroke={outline} strokeWidth="3" />
            <rect x="65" y="92" width="8" height="14" rx="3" fill={pants} stroke={outline} strokeWidth="3" />
            <ellipse cx="51" cy="107" rx="6" ry="4" fill={shoes} stroke={outline} strokeWidth="3" />
            <ellipse cx="69" cy="107" rx="6" ry="4" fill={shoes} stroke={outline} strokeWidth="3" />

            {renderHead(false)}

            {/* Arms and Racket */}
            {activeFrame === 1 ? (
              <g>
                {/* Left hand holding shuttlecock */}
                <path d="M42 74 Q32 76, 26 78" fill="none" stroke={outline} strokeWidth="5.5" strokeLinecap="round" />
                <path d="M42 74 Q32 76, 26 78" fill="none" stroke={skin} strokeWidth="3" strokeLinecap="round" />
                {/* Tiny shuttlecock */}
                <path d="M22 74 L25 80 L19 80 Z" fill="#FFFFFF" stroke={outline} strokeWidth="1.5" />
                <circle cx="22" cy="74" r="2.5" fill="#E63946" />

                {/* Right arm holding racket down */}
                <path d="M78 74 Q88 80, 92 88" fill="none" stroke={outline} strokeWidth="5.5" strokeLinecap="round" />
                <path d="M78 74 Q88 80, 92 88" fill="none" stroke={skin} strokeWidth="3" strokeLinecap="round" />
                
                {/* Racket downward angle */}
                <g transform="translate(90, 85) rotate(140)">
                  <line x1="0" y1="0" x2="0" y2="22" stroke={outline} strokeWidth="2" />
                  <ellipse cx="0" cy="28" rx="7" ry="9" fill="none" stroke={outline} strokeWidth="2.5" />
                  {/* Grid in racket */}
                  <line x1="-5" y1="28" x2="5" y2="28" stroke={outline} strokeWidth="1" />
                  <line x1="0" y1="20" x2="0" y2="36" stroke={outline} strokeWidth="1" />
                </g>
              </g>
            ) : (
              <g>
                {/* Left hand balanced out */}
                <path d="M42 74 Q30 80, 24 82" fill="none" stroke={outline} strokeWidth="5.5" strokeLinecap="round" />
                <path d="M42 74 Q30 80, 24 82" fill="none" stroke={skin} strokeWidth="3" strokeLinecap="round" />

                {/* Right arm reaching UP to hit */}
                <path d="M78 70 Q90 55, 96 42" fill="none" stroke={outline} strokeWidth="5.5" strokeLinecap="round" />
                <path d="M78 70 Q90 55, 96 42" fill="none" stroke={skin} strokeWidth="3" strokeLinecap="round" />

                {/* Racket pointed UP */}
                <g transform="translate(96, 38) rotate(-20)">
                  <line x1="0" y1="0" x2="0" y2="-22" stroke={outline} strokeWidth="2" />
                  <ellipse cx="0" cy="-28" rx="7" ry="9" fill="none" stroke={outline} strokeWidth="2.5" />
                  <line x1="-5" y1="-28" x2="5" y2="-28" stroke={outline} strokeWidth="1" />
                  <line x1="0" y1="-20" x2="0" y2="-36" stroke={outline} strokeWidth="1" />
                </g>

                {/* Flying shuttlecock above head */}
                <motion.g
                  animate={{ x: [-20, -5], y: [-30, -10] }}
                  transition={{ duration: 0.4, repeat: Infinity }}
                >
                  <path d="M44 32 L38 38 L48 42 Z" fill="#FFFFFF" stroke={outline} strokeWidth="1.5" />
                  <circle cx="45" cy="31" r="2.5" fill="#E63946" />
                  {/* Impact lines */}
                  <line x1="32" y1="28" x2="36" y2="30" stroke={outline} strokeWidth="1.5" />
                  <line x1="38" y1="22" x2="40" y2="26" stroke={outline} strokeWidth="1.5" />
                </motion.g>
              </g>
            )}
          </g>
        )}

        {type === 'volleyball' && (
          <g>
            {/* Body */}
            <rect x="44" y="64" width="32" height="28" rx="8" fill={shirt} stroke={outline} strokeWidth="3" />
            
            {/* Legs */}
            <rect x="47" y="92" width="8" height="14" rx="3" fill={pants} stroke={outline} strokeWidth="3" />
            <rect x="65" y="92" width="8" height="14" rx="3" fill={pants} stroke={outline} strokeWidth="3" />
            <ellipse cx="51" cy="107" rx="6" ry="4" fill={shoes} stroke={outline} strokeWidth="3" />
            <ellipse cx="69" cy="107" rx="6" ry="4" fill={shoes} stroke={outline} strokeWidth="3" />

            {renderHead(false)}

            {/* Arms and Volleyball */}
            {activeFrame === 1 ? (
              <g>
                {/* Arms together in ready bump position */}
                <path d="M42 74 Q60 84, 60 92" fill="none" stroke={outline} strokeWidth="6" strokeLinecap="round" />
                <path d="M42 74 Q60 84, 60 92" fill="none" stroke={skin} strokeWidth="3.5" strokeLinecap="round" />
                <path d="M78 74 Q60 84, 60 92" fill="none" stroke={outline} strokeWidth="6" strokeLinecap="round" />
                <path d="M78 74 Q60 84, 60 92" fill="none" stroke={skin} strokeWidth="3.5" strokeLinecap="round" />

                {/* Volleyball hovering on arms */}
                <circle cx="60" cy="74" r="9" fill="#FAF8F4" stroke={outline} strokeWidth="2.5" />
                {/* Curved swirly lines on volleyball */}
                <path d="M53 70 Q60 74, 67 70 M53 78 Q60 74, 67 78" fill="none" stroke={outline} strokeWidth="1.5" />
              </g>
            ) : (
              <g>
                {/* Jumping legs slightly curved */}
                <path d="M44 74 Q32 60, 24 64" fill="none" stroke={outline} strokeWidth="6.5" strokeLinecap="round" />
                <path d="M44 74 Q32 60, 24 64" fill="none" stroke={skin} strokeWidth="3.5" strokeLinecap="round" />

                {/* Right hand spiking UP */}
                <path d="M78 70 Q88 52, 94 36" fill="none" stroke={outline} strokeWidth="6.5" strokeLinecap="round" />
                <path d="M78 70 Q88 52, 94 36" fill="none" stroke={skin} strokeWidth="3.5" strokeLinecap="round" />

                {/* Spiked volleyball flying down */}
                <motion.g
                  animate={{ x: [20, 45], y: [-10, 15] }}
                  transition={{ duration: 0.4, repeat: Infinity }}
                >
                  <circle cx="102" cy="46" r="9" fill="#FAF8F4" stroke={outline} strokeWidth="2.5" />
                  <path d="M95 42 Q102 46, 109 42 M95 50 Q102 46, 109 50" fill="none" stroke={outline} strokeWidth="1.5" />
                  {/* Speed lines */}
                  <line x1="88" y1="38" x2="94" y2="41" stroke={outline} strokeWidth="2" />
                  <line x1="90" y1="46" x2="95" y2="48" stroke={outline} strokeWidth="1.5" />
                </motion.g>
              </g>
            )}
          </g>
        )}

        {type === 'table_tennis' && (
          <g>
            {/* Body */}
            <rect x="44" y="64" width="32" height="28" rx="8" fill={shirt} stroke={outline} strokeWidth="3" />
            
            {/* Legs */}
            <rect x="47" y="92" width="8" height="14" rx="3" fill={pants} stroke={outline} strokeWidth="3" />
            <rect x="65" y="92" width="8" height="14" rx="3" fill={pants} stroke={outline} strokeWidth="3" />
            <ellipse cx="51" cy="107" rx="6" ry="4" fill={shoes} stroke={outline} strokeWidth="3" />
            <ellipse cx="69" cy="107" rx="6" ry="4" fill={shoes} stroke={outline} strokeWidth="3" />

            {renderHead(false)}

            {/* Arms, Paddle and Ping Pong Ball */}
            {activeFrame === 1 ? (
              <g>
                {/* Left arm waving */}
                <path d="M42 74 Q30 76, 26 80" fill="none" stroke={outline} strokeWidth="5.5" strokeLinecap="round" />
                <path d="M42 74 Q30 76, 26 80" fill="none" stroke={skin} strokeWidth="3" strokeLinecap="round" />

                {/* Right hand holding Table Tennis Paddle */}
                <path d="M78 74 Q88 78, 92 84" fill="none" stroke={outline} strokeWidth="5.5" strokeLinecap="round" />
                <path d="M78 74 Q88 78, 92 84" fill="none" stroke={skin} strokeWidth="3" strokeLinecap="round" />
                
                {/* Paddle */}
                <g transform="translate(93, 82) rotate(15)">
                  <line x1="0" y1="0" x2="0" y2="10" stroke={outline} strokeWidth="3.5" strokeLinecap="round" />
                  <circle cx="0" cy="-6" r="6.5" fill="#E63946" stroke={outline} strokeWidth="2.5" />
                </g>
                
                {/* Tiny orange ball sitting on table or in air */}
                <circle cx="106" cy="68" r="3" fill="#F4A261" stroke={outline} strokeWidth="1" />
              </g>
            ) : (
              <g>
                {/* Right arm swinging across body */}
                <path d="M78 74 Q64 78, 56 74" fill="none" stroke={outline} strokeWidth="5.5" strokeLinecap="round" />
                <path d="M78 74 Q64 78, 56 74" fill="none" stroke={skin} strokeWidth="3" strokeLinecap="round" />

                {/* Paddle in swing pose */}
                <g transform="translate(54, 74) rotate(-35)">
                  <line x1="0" y1="0" x2="0" y2="8" stroke={outline} strokeWidth="3" />
                  <circle cx="0" cy="-5" r="6.5" fill="#E63946" stroke={outline} strokeWidth="2.5" />
                </g>

                {/* Flying table tennis ball with nice trail */}
                <motion.g
                  animate={{ x: [30, -5], y: [-5, 12] }}
                  transition={{ duration: 0.3, repeat: Infinity }}
                >
                  <circle cx="85" cy="55" r="3" fill="#F4A261" stroke={outline} strokeWidth="1.2" />
                  {/* Trail */}
                  <path d="M94 50 L88 53" stroke={outline} strokeWidth="1" strokeLinecap="round" />
                </motion.g>
              </g>
            )}
          </g>
        )}
        </svg>
      )}
    </motion.div>
  );
};


import React from 'react';
import {
  ShieldOff,
  ShieldX,
  Snowflake,
  Minus,
  Lock,
  Shield,
  UserX,
  UserMinus,
  Crown,
  Bomb,
  EyeOff,
  Ban,
} from 'lucide-react';

// Base piece component to create the glitch effect
const GlitchPiece: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <svg viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <g transform="translate(1 -1)" className="text-[#FF00FF] opacity-80">{children}</g>
        <g transform="translate(-1 1)" className="text-[#00FFFF] opacity-80">{children}</g>
        <g className="text-white">{children}</g>
    </svg>
);

const BlackGlitchPiece: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <svg viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <g transform="translate(1 -1)" className="text-[#FF00FF] opacity-70">{children}</g>
        <g transform="translate(-1 1)" className="text-[#00FFFF] opacity-70">{children}</g>
        <g className="text-gray-900">{children}</g>
    </svg>
);


export const Pawn: React.FC = () => <path d="M22.5 9C19.5 9 19 12 19 14C19 16 20 18.5 22.5 18.5C25 18.5 26 16 26 14C26 12 25.5 9 22.5 9Z M16 20L30 20L30 25L16 25L16 20Z M14 27L32 27L32 30L14 30L14 27Z M12 32L34 32L34 36L12 36L12 32Z" fill="currentColor" />;
export const Rook: React.FC = () => <path d="M12 10L16 10L16 14L20 14L20 10L26 10L26 14L30 14L30 10L34 10L34 18L12 18L12 10Z M14 20L32 20L32 30L14 30L14 20Z M12 32L34 32L34 36L12 36L12 32Z" fill="currentColor" />;
export const Knight: React.FC = () => <path d="M18 10C18 10 15 14 15 18C15 22 18 24 18 24L21 24L21 20L25 20C25 20 32 12 32 8C32 4 28 4 28 4L24 8L20 8L18 10Z M16 26L30 26L28 32L18 32L16 26Z M14 34L32 34L32 38L14 38L14 34Z" fill="currentColor" />;
export const Bishop: React.FC = () => <path d="M22.5 8C20.5 8 19 10 19 12C19 14 20.5 16 22.5 16C24.5 16 26 14 26 12C26 10 24.5 8 22.5 8Z M18 18L28 18L22.5 28L18 18Z M16 30L30 30L30 32L16 32L16 30Z M14 34L32 34L32 38L14 38L14 34Z" fill="currentColor" />;
export const Queen: React.FC = () => <path d="M12 12L14 24L18 18L22.5 24L27 18L31 24L33 12L12 12Z M18 26L27 26L22.5 32L18 26Z M14 34L32 34L32 38L14 38L14 34Z" fill="currentColor" />;
export const King: React.FC = () => <path d="M22.5 8L20 14L16 14L16 18L20 18L20 24L25 24L25 18L29 18L29 14L25 14L22.5 8Z M16 26L30 26L30 30L16 30L16 26Z M14 32L32 32L32 36L14 36L14 32Z" fill="currentColor" />;

export const WhitePawn: React.FC = () => <GlitchPiece><Pawn /></GlitchPiece>;
export const WhiteRook: React.FC = () => <GlitchPiece><Rook /></GlitchPiece>;
export const WhiteKnight: React.FC = () => <GlitchPiece><Knight /></GlitchPiece>;
export const WhiteBishop: React.FC = () => <GlitchPiece><Bishop /></GlitchPiece>;
export const WhiteQueen: React.FC = () => <GlitchPiece><Queen /></GlitchPiece>;
export const WhiteKing: React.FC = () => <GlitchPiece><King /></GlitchPiece>;

export const BlackPawn: React.FC = () => <BlackGlitchPiece><Pawn /></BlackGlitchPiece>;
export const BlackRook: React.FC = () => <BlackGlitchPiece><Rook /></BlackGlitchPiece>;
export const BlackKnight: React.FC = () => <BlackGlitchPiece><Knight /></BlackGlitchPiece>;
export const BlackBishop: React.FC = () => <BlackGlitchPiece><Bishop /></BlackGlitchPiece>;
export const BlackQueen: React.FC = () => <BlackGlitchPiece><Queen /></BlackGlitchPiece>;
export const BlackKing: React.FC = () => <BlackGlitchPiece><King /></BlackGlitchPiece>;

export const KingLogo = ({ className, style }: { className?: string, style?: React.CSSProperties }) => (
    <svg className={className} style={style} viewBox="0 0 45 45" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <King />
    </svg>
);

export const SlowedIcon = ({ className }: { className?: string }) => (
    <ShieldOff className={className} />
);

export const WeakenedIcon = ({ className }: { className?: string }) => (
    <ShieldOff className={className} />
);

export const CorruptedIcon = ({ className }: { className?: string }) => (
    <ShieldX className={className} />
);

export const FrozenIcon = ({ className }: { className?: string }) => (
    <Snowflake className={className} />
);
export const LimitedIcon = ({ className }: { className?: string }) => (
    <Minus className={className} />
);
export const ShackledIcon = ({ className }: { className?: string }) => (
    <Lock className={className} />
);
export const PacifistIcon = ({ className }: { className?: string }) => (
    <Shield className={className} />
);
export const CowardiceIcon = ({ className }: { className?: string }) => (
    <UserX className={className} />
);
export const IsolatedIcon = ({ className }: { className?: string }) => (
    <UserMinus className={className} />
);
export const NobilityLockIcon = ({ className }: { className?: string }) => (
    <Crown className={className} />
);
export const BackRankJailIcon = ({ className }: { className?: string }) => (
    <Ban className={className} />
);
export const ShortFuseIcon = ({ className }: { className?: string }) => (
    <Bomb className={className} />
);
export const GhostingIcon = ({ className }: { className?: string }) => (
    <EyeOff className={className} />
);

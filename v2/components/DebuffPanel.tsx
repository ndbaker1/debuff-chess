
import React from 'react';
import type { Debuff, DebuffId, Move, PlayerColor } from '../types';
import { CornerBox } from './CornerBox';
import { GamePhase, GameMode } from '../App';
import { DEBUFFS } from '@/services/debuffs';

interface DebuffPanelProps {
    activeDebuff: Debuff | null;
    isDebuffOnMe: boolean;
    previewedMove?: Move | null;
    debuffs: [DebuffId, Debuff][];
    turn: PlayerColor;
    gamePhase: GamePhase;
    gameMode: GameMode;
    showDebuffModal: boolean;
}

export const DebuffPanel: React.FC<DebuffPanelProps> = ({ activeDebuff, isDebuffOnMe, previewedMove, debuffs, turn, gamePhase, gameMode, showDebuffModal }) => {
    if (previewedMove) {
        const movingPlayer = previewedMove.piece.color;
        const item = debuffs.find(([id]) => id === previewedMove.activeDebuff);
        if (item) {
            const [debuffId, debuff] = item;

            return (
                <CornerBox className="w-full">
                    <div className="bg-gray-800/50 border-2 border-yellow-400 p-4 w-full text-white font-pixel text-2xl yellow-glow">
                        <h2 className="text-3xl text-white mb-4 break-words">HISTORY PREVIEW</h2>
                        <div className="p-2 bg-gray-900/50">
                            <p className="text-yellow-300 text-xl">ACTIVE DEBUFF FOR {movingPlayer === 'w' ? 'WHITE' : 'BLACK'}:</p>
                            {debuff && debuffId !== DEBUFFS.NONE.name ? (
                                <div className="flex items-center mt-1">
                                    {debuff.icon && <debuff.icon className="w-8 h-8 mr-4 text-yellow-400" />}
                                    <div>
                                        <p className="text-2xl">{debuff.name}</p>
                                        <p className="text-lg text-gray-400">{debuff.description}</p>
                                    </div>
                                </div>
                            ) : (
                                <p className="text-gray-400">None</p>
                            )}
                        </div>
                    </div>
                </CornerBox>
            );
        }
    } else if (gamePhase === GamePhase.SELECTING_DEBUFF && !showDebuffModal && gameMode === GameMode.P2P) {
        return (
            <CornerBox className="w-full">
                <div className="bg-gray-800/50 border-2 border-yellow-400 p-4 w-full text-white font-pixel text-2xl yellow-glow">
                    <h2 className="text-3xl text-white mb-4 break-words">DEBUFF STATUS</h2>
                    <div className="p-2 bg-gray-900/50 text-center">
                        <p className="text-yellow-400 text-xl animate-pulse">Opponent is selecting a debuff...</p>
                    </div>
                </div>
            </CornerBox>
        );
    }

    const debuffedPlayerName = turn === 'w' ? 'WHITE' : 'BLACK';
    const title = `DEBUFF ON ${debuffedPlayerName}`;

    const borderColor = isDebuffOnMe ? "border-red-500" : "border-cyan-400";
    const glowClass = isDebuffOnMe ? "red-glow" : "cyan-glow";
    const titleColor = isDebuffOnMe ? "text-red-400" : "text-cyan-300";
    const iconColor = isDebuffOnMe ? "text-red-500" : "text-cyan-400";

    return (
        <CornerBox className="w-full">
            <div className={`bg-gray-800/50 border-2 p-4 w-full text-white font-pixel text-2xl ${borderColor} ${glowClass}`}>
                <h2 className="text-3xl text-white mb-4 break-words">DEBUFF STATUS</h2>
                <div className="p-2 bg-gray-900/50">
                    <p className={`${titleColor} text-xl`}>{activeDebuff ? title : "ACTIVE DEBUFF:"}</p>
                    {activeDebuff ? (
                        <div className="flex items-center mt-1">
                            {activeDebuff.icon && <activeDebuff.icon className={`w-8 h-8 mr-4 ${iconColor}`} />}
                            <div>
                                <p className="text-2xl">{activeDebuff.name}</p>
                                <p className="text-lg text-gray-400">{activeDebuff.description}</p>
                            </div>
                        </div>
                    ) : (
                        <p className="text-gray-400 mt-1">None</p>
                    )}
                </div>
            </div>
        </CornerBox>
    );
};

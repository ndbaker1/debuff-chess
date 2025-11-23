import React from 'react';

export enum PieceType {
    PAWN = 'p',
    KNIGHT = 'n',
    BISHOP = 'b',
    ROOK = 'r',
    QUEEN = 'q',
    KING = 'k',
}

export enum PlayerColor {
    WHITE = 'w',
    BLACK = 'b',
}

export interface Piece {
    type: PieceType;
    color: PlayerColor;
}

export type Square = Piece | null;
export type Board = Square[][];
export type Coord = [number, number];

export interface Move {
    from: Coord;
    to: Coord;
    piece: Piece;
    notation: string;
    boardBefore: Board;
    activeDebuff: DebuffId;
}

export enum DebuffId {
    NONE = 'NONE',
    WEAKENED = 'WEAKENED',
    CORRUPTED = 'CORRUPTED',
    // New Debuffs
    FROZEN = 'FROZEN',
    LIMITED = 'LIMITED',
    SHACKLED = 'SHACKLED',
    PACIFIST = 'PACIFIST',
    COWARDICE = 'COWARDICE',
    ISOLATED = 'ISOLATED',
    NOBILITY_LOCK = 'NOBILITY_LOCK',
    BACK_RANK_JAIL = 'BACK_RANK_JAIL',
    SHORT_FUSE = 'SHORT_FUSE',
    GHOSTING = 'GHOSTING',
}

export interface DebuffSelectionOptions {
    from: Coord;
    to: Coord;
}

export class Debuff {
    name?: string;
    description?: string;
    icon?: React.ComponentType<{ className?: string }>;
    canSelectPiece?: (_: { piece: Piece, from: Coord, board: Board }) => boolean;
    filterMoves?: (_: { moves: Coord[], from: Coord, board: Board, piece: Piece }) => Coord[];
}

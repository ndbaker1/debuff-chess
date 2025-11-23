import { Debuff } from "../types";
import { DebuffId, PieceType, PlayerColor } from "../types";
import {
    CorruptedIcon,
    WeakenedIcon,
    FrozenIcon,
    LimitedIcon,
    ShackledIcon,
    PacifistIcon,
    CowardiceIcon,
    IsolatedIcon,
    NobilityLockIcon,
    BackRankJailIcon,
    ShortFuseIcon,
    GhostingIcon,
} from "../components/Icons";

export const DEBUFFS: Record<DebuffId, Debuff> = {
    [DebuffId.NONE]: {
        name: "None",
        description: "No active debuff.",
    },
    [DebuffId.WEAKENED]: {
        name: 'Weakened',
        description: 'Opponent cannot move their Queen.',
        icon: WeakenedIcon,
        canSelectPiece: ({ piece }) => piece.type !== PieceType.QUEEN,
    },
    [DebuffId.CORRUPTED]: {
        name: 'Corrupted',
        description: 'Opponent cannot move pieces more than 2 squares.',
        icon: CorruptedIcon,
        canSelectPiece: () => true,
        filterMoves: ({ moves, from: [from_y, from_x] }) => {
            return moves.filter(([to_y, to_x]) => Math.abs(to_y - from_y) <= 2 && Math.abs(to_x - from_x) <= 2);
        }
    },
    [DebuffId.FROZEN]: {
        name: 'Frozen',
        description: 'Opponent cannot move their Knights.',
        icon: FrozenIcon,
        canSelectPiece: ({ piece }) => piece.type !== PieceType.KNIGHT,
    },
    [DebuffId.LIMITED]: {
        name: 'Limited',
        description: 'Opponent Rooks can only move up to 3 squares.',
        icon: LimitedIcon,
        canSelectPiece: () => true,
        filterMoves: ({ moves, piece, from: [from_y, from_x], }) => {
            if (piece.type !== PieceType.ROOK) return moves;
            return moves.filter(([to_y, to_x]) => Math.abs(to_y - from_y) <= 3 && Math.abs(to_x - from_x) <= 3);
        },
    },
    [DebuffId.SHACKLED]: {
        name: 'Shackled',
        description: 'Opponent cannot move their Bishops.',
        icon: ShackledIcon,
        canSelectPiece: ({ piece }) => piece.type !== PieceType.BISHOP,
        filterMoves: ({ moves }) => moves,
    },
    [DebuffId.PACIFIST]: {
        name: 'Pacifist',
        description: 'Opponent cannot capture any pieces.',
        icon: PacifistIcon,
        canSelectPiece: () => true,
        filterMoves: ({ moves, board }) => {
            return moves.filter(([y, x]) => !board[y][x]);
        },
    },
    [DebuffId.COWARDICE]: {
        name: 'Cowardice',
        description: 'Opponent cannot move their King.',
        icon: CowardiceIcon,
        canSelectPiece: ({ piece }) => piece.type !== PieceType.KING,
        filterMoves: ({ moves }) => moves,
    },
    [DebuffId.ISOLATED]: {
        name: 'Isolated',
        description: 'Opponent can only move pieces not adjacent to friendly pieces.',
        icon: IsolatedIcon,
        canSelectPiece: ({ piece, from: [y, x], board }) => {
            const directions = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
            for (const [dr, dc] of directions) {
                const newR = y + dr;
                const newC = x + dc;
                if (newR >= 0 && newR < 8 && newC >= 0 && newC < 8 && board[newR][newC]?.color === piece.color) {
                    return false; // Found adjacent friendly piece
                }
            }
            return true;
        },
        filterMoves: ({ moves }) => moves,
    },
    [DebuffId.NOBILITY_LOCK]: {
        name: 'Nobility Lock',
        description: 'Opponent can only move Pawns and the King.',
        icon: NobilityLockIcon,
        canSelectPiece: ({ piece }) => piece.type === PieceType.PAWN || piece.type === PieceType.KING,
        filterMoves: ({ moves }) => moves,
    },
    [DebuffId.BACK_RANK_JAIL]: {
        name: 'Back Rank Jail',
        description: "Opponent's pieces on their back rank cannot move.",
        icon: BackRankJailIcon,
        canSelectPiece: ({ piece, from: [y, _] }) => {
            const backRank = piece.color === PlayerColor.WHITE ? 7 : 0;
            return y !== backRank;
        },
        filterMoves: ({ moves }) => moves,
    },
    [DebuffId.SHORT_FUSE]: {
        name: 'Short Fuse',
        description: "Opponent's Pawns cannot move two squares on their first move.",
        icon: ShortFuseIcon,
        canSelectPiece: () => true,
        filterMoves: ({ moves, from: [_, from_x], piece }) => {
            if (piece.type !== PieceType.PAWN) return moves;
            return moves.filter(([_, to_x]) => Math.abs(to_x - from_x) < 2);
        },
    },
    [DebuffId.GHOSTING]: {
        name: 'Ghosting',
        description: 'Opponent cannot move pieces to the two center columns.',
        icon: GhostingIcon,
        canSelectPiece: () => true,
        filterMoves: ({ moves }) => {
            return moves.filter(([_, x]) => [3, 4].includes(x));
        },
    },
};

export const DEBUFF_LIST = Object.entries(DEBUFFS).filter(([id]) => id !== DebuffId.NONE) as [DebuffId, Debuff][];

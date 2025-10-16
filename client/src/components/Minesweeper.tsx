import { useState } from 'react';
import { Button } from '@/components/ui/button';
import XPDialog from './XPDialog';

type Cell = {
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  neighborMines: number;
};

const GRID_SIZE = 9;
const MINE_COUNT = 10;

const createBoard = (): Cell[][] => {
  const board: Cell[][] = Array(GRID_SIZE)
    .fill(null)
    .map(() =>
      Array(GRID_SIZE)
        .fill(null)
        .map(() => ({
          isMine: false,
          isRevealed: false,
          isFlagged: false,
          neighborMines: 0,
        }))
    );

  let minesPlaced = 0;
  while (minesPlaced < MINE_COUNT) {
    const row = Math.floor(Math.random() * GRID_SIZE);
    const col = Math.floor(Math.random() * GRID_SIZE);
    if (!board[row][col].isMine) {
      board[row][col].isMine = true;
      minesPlaced++;
    }
  }

  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (!board[row][col].isMine) {
        let count = 0;
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const newRow = row + dr;
            const newCol = col + dc;
            if (
              newRow >= 0 &&
              newRow < GRID_SIZE &&
              newCol >= 0 &&
              newCol < GRID_SIZE &&
              board[newRow][newCol].isMine
            ) {
              count++;
            }
          }
        }
        board[row][col].neighborMines = count;
      }
    }
  }

  return board;
};

export default function Minesweeper() {
  const [board, setBoard] = useState<Cell[][]>(createBoard());
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const [dialogMessage, setDialogMessage] = useState<{ title: string; message: string; icon: 'error' | 'success' } | null>(null);

  const checkWin = (board: Cell[][]) => {
    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        if (!board[row][col].isMine && !board[row][col].isRevealed) {
          return false;
        }
      }
    }
    return true;
  };

  const handleCellClick = (row: number, col: number) => {
    if (gameOver || won || board[row][col].isFlagged) return;

    const newBoard = [...board.map((r) => [...r])];
    if (newBoard[row][col].isMine) {
      newBoard[row][col].isRevealed = true;
      setBoard(newBoard);
      setGameOver(true);
      setDialogMessage({ title: 'Minesweeper', message: 'Game Over! You hit a mine!', icon: 'error' });
      return;
    }

    revealCell(newBoard, row, col);
    
    if (checkWin(newBoard)) {
      setWon(true);
      setBoard(newBoard);
      setDialogMessage({ title: 'Minesweeper', message: 'Congratulations! You won!', icon: 'success' });
      return;
    }
    
    setBoard(newBoard);
  };

  const revealCell = (board: Cell[][], row: number, col: number) => {
    if (
      row < 0 ||
      row >= GRID_SIZE ||
      col < 0 ||
      col >= GRID_SIZE ||
      board[row][col].isRevealed ||
      board[row][col].isFlagged
    ) {
      return;
    }

    board[row][col].isRevealed = true;

    if (board[row][col].neighborMines === 0) {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          revealCell(board, row + dr, col + dc);
        }
      }
    }
  };

  const handleRightClick = (e: React.MouseEvent, row: number, col: number) => {
    e.preventDefault();
    if (gameOver || won || board[row][col].isRevealed) return;

    const newBoard = [...board.map((r) => [...r])];
    newBoard[row][col].isFlagged = !newBoard[row][col].isFlagged;
    setBoard(newBoard);
  };

  const resetGame = () => {
    setBoard(createBoard());
    setGameOver(false);
    setWon(false);
    setDialogMessage(null);
  };

  const getCellColor = (num: number) => {
    const colors = ['', '#0000FF', '#008000', '#FF0000', '#000080', '#800000', '#008080', '#000000', '#808080'];
    return colors[num] || '#000000';
  };

  return (
    <div className="h-full flex flex-col items-center justify-center bg-[#C0C0C0] p-4">
      {dialogMessage && (
        <XPDialog
          title={dialogMessage.title}
          message={dialogMessage.message}
          icon={dialogMessage.icon}
          onClose={() => setDialogMessage(null)}
        />
      )}
      <div className="mb-4">
        <Button onClick={resetGame} data-testid="button-reset">
          New Game
        </Button>
      </div>
      <div className="inline-block border-4 border-white border-t-[#808080] border-l-[#808080] p-2 bg-[#C0C0C0]">
        {board.map((row, rowIndex) => (
          <div key={rowIndex} className="flex">
            {row.map((cell, colIndex) => (
              <button
                key={colIndex}
                className={`w-6 h-6 border-2 flex items-center justify-center text-xs font-bold ${
                  cell.isRevealed
                    ? 'border-gray-400 bg-[#C0C0C0]'
                    : 'border-white border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#C0C0C0] hover:bg-[#D0D0D0]'
                }`}
                onClick={() => handleCellClick(rowIndex, colIndex)}
                onContextMenu={(e) => handleRightClick(e, rowIndex, colIndex)}
                data-testid={`cell-${rowIndex}-${colIndex}`}
              >
                {cell.isFlagged && !cell.isRevealed && '⚑'}
                {cell.isRevealed && cell.isMine && '✱'}
                {cell.isRevealed && !cell.isMine && cell.neighborMines > 0 && (
                  <span style={{ color: getCellColor(cell.neighborMines) }}>
                    {cell.neighborMines}
                  </span>
                )}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

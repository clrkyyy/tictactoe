import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GameLogic {
  gameBoard: string[] = Array(9).fill('');
  currentPlayer: 'X' | 'O' = 'X';
  scores = { X: 0, O: 0 };
  private lastWinningCombo: number[] | null = null; // Store winning combo

  constructor() {
    console.log('Initial board:', this.gameBoard);
  }

  private readonly WIN_LINES: number[][] = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  makeMove(index: number) {
    if (this.gameBoard[index] !== '') {
      console.log('Cell already occupied!');
      return;
    }

    this.gameBoard[index] = this.currentPlayer;

    const winner = this.checkWin();
    if (winner) {
      console.log(`${winner} wins!`);
      this.scores[winner as 'X' | 'O']++;
      return;
    }

    if (!this.gameBoard.includes('')) {
      console.log("It's a draw!");
      return;
    }

    this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
  }

  private checkWin(): string | null {
    for (const [a, b, c] of this.WIN_LINES) {
      if (
        this.gameBoard[a] &&
        this.gameBoard[a] === this.gameBoard[b] &&
        this.gameBoard[a] === this.gameBoard[c]
      ) {
        this.lastWinningCombo = [a, b, c]; // Store winning cells
        return this.gameBoard[a];
      }
    }
    this.lastWinningCombo = null;
    return null;
  }

  // Public method to get winning combo (called from component)
  getWinningCombo(): number[] | null {
    return this.lastWinningCombo;
  }

  resetGame() {
    this.gameBoard = Array(9).fill('');
    this.currentPlayer = 'X';
    this.lastWinningCombo = null;
    console.log('Game reset. New board:', this.gameBoard);
  }

  resetScores() {
    this.scores = { X: 0, O: 0 };
    console.log('Scores reset.');
  }
}
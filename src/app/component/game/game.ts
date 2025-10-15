import { Component } from '@angular/core';
import { GameLogic } from '../../services/game-logic';
import { CommonModule } from '@angular/common';
import { RippleModule } from 'primeng/ripple';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-game',
  imports: [CommonModule, RippleModule, CardModule, ButtonModule],
  templateUrl: './game.html',
  styleUrl: './game.css'
})
export class Game {
  winner: string | null = null;
  message: string = "Player X's turn";
  private lastMoveIndex: number = -1; // Track last move for animation
  winningCombo: number[] | null = null; // Track winning cells

  constructor(public game: GameLogic) {
  }

  handleCellClick(index: number) {
    if (this.winner) return;

    this.game.makeMove(index);

    // Set last move for animation
    this.lastMoveIndex = index;
    setTimeout(() => {
      this.lastMoveIndex = -1;
    }, 400);

    const winner = this.game['checkWin']();
    if (winner) {
      this.winner = winner;
      this.message = `${winner} wins!`;
      this.winningCombo = this.game['getWinningCombo'](); // Get winning cells
      return;
    }

    if (!this.game.gameBoard.includes('')) {
      this.message = "It's a draw!";
      return;
    }
    this.message = `Player ${this.game.currentPlayer}'s turn`;
  }

  // Check if this cell should animate
  shouldAnimate(index: number): boolean {
    return this.lastMoveIndex === index;
  }

  resetGame() {
    this.game.resetGame();
    this.winner = null;
    this.winningCombo = null;
    this.lastMoveIndex = -1;
    this.message = "Player X's turn";
  }

  resetScores() {
    this.game.scores = { X: 0, O: 0 };
    this.resetGame();
  }
}
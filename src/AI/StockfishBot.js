export class StockfishBot {
  constructor() {
    // Top-tier approach: Use Vite's native new Worker(new URL(...)) to ensure compilation stability
    this.engine = new Worker(new URL('../../stockfish/stockfish.js', import.meta.url));
  }

  askStockfishMove(gameFen) {
    return new Promise((resolve, reject) => {
      this.engine.postMessage("position fen " + gameFen);
      this.engine.postMessage("go movetime 2000");

      // Reject timeout to prevent infinite hanging
      const timeout = setTimeout(() => {
        reject(new Error("Stockfish engine timed out."));
      }, 10000);

      this.engine.onmessage = (event) => {
        if (typeof event.data === "string" && event.data.startsWith("bestmove")) {
          clearTimeout(timeout);
          const best = event.data.split(" ")[1];
          resolve(best); 
        }
      };
    });
  }
}

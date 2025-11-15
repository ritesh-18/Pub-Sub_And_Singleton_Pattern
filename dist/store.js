"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gameManager = exports.GameManager = void 0;
// export const games:Game[]=[];
//now implementing the stores in  right ways
class GameManager {
    constructor() {
        this.games = [];
        this.games = [];
    }
    static getInstance() {
        if (GameManager.instance) {
            return GameManager.instance; //instance already exist no need to create another instance
        }
        //if not , then create new instance
        GameManager.instance = new GameManager();
        return GameManager.instance;
    }
    addMove(gameId, move) {
        console.log(`Adding move ${move} to game ${gameId}`);
        const game = this.games.find((game) => game.id === gameId);
        game === null || game === void 0 ? void 0 : game.moves.push(move);
    }
    addGame(gameId) {
        const game = {
            id: gameId,
            whitePlayerName: "alice",
            blackPayerName: "max",
            moves: [],
        };
        this.games.push(game);
    }
}
exports.GameManager = GameManager;
//  export const gameManager=new GameManager()
exports.gameManager = GameManager.getInstance();

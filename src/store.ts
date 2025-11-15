interface Game {
  id: string;
  whitePlayerName: string;
  blackPayerName: string;
  moves: string[];
}

// export const games:Game[]=[];

//now implementing the stores in  right ways
export class GameManager {
  games: Game[] = [];
  // but there is a problem we need to create an instance again and again(we can avoid by only exporting the new instances which can maintain the same obj everywhere)but using this we are able to write the code to create new obj(actually it was the same obj)even though we are able to create

  // to avoid this we need to make our class singleton class
  //make the constructor private and create a static methods and varibale which are associated with class (not with obj)
  private static instance: GameManager;
  private constructor() {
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
  addMove(gameId: string, move: string) {
    console.log(`Adding move ${move} to game ${gameId}`);
    const game = this.games.find((game) => game.id === gameId);
    game?.moves.push(move);
  }
  addGame(gameId: string) {
    const game: Game = {
      id: gameId,
      whitePlayerName: "alice",
      blackPayerName: "max",
      moves: [],
    };
    this.games.push(game);
  }
}
//  export const gameManager=new GameManager()
export const gameManager = GameManager.getInstance();

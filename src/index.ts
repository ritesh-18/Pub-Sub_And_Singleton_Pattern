import { startLogger } from "./logger";
import { gameManager } from "./store";


//now we are simulating the chess like game in which we are simply pushing the {oppononent names} with empty moves after every 5 sec

startLogger(); // it will log the games variable 
// const gameManager=new GameManager()
setInterval(()=>{
   gameManager.addGame(Math.random().toString())
//    console.log(gameManager.games)
}, 5000) 
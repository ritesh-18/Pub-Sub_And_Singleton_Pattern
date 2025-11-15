import { gameManager } from "./store";

// const gameManager=new GameManager()
export function startLogger(){
setInterval(()=>{
    console.log(gameManager.games)
}, 5000)
}

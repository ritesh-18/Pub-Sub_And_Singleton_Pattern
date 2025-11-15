"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const logger_1 = require("./logger");
const store_1 = require("./store");
//now we are simulating the chess like game in which we are simply pushing the {oppononent names} with empty moves after every 5 sec
(0, logger_1.startLogger)(); // it will log the games variable 
// const gameManager=new GameManager()
setInterval(() => {
    store_1.gameManager.addGame(Math.random().toString());
    //    console.log(gameManager.games)
}, 5000);

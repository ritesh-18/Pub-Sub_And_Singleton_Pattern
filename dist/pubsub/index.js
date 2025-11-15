"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const PubSubManager_1 = require("./PubSubManager");
//simulating users
// setInterval(() => {
//     PubSubManager.getInstance().addUserToStock(Math.random().toString() , "stock")
//     console.log(PubSubManager.getInstance().getUsers())
// }, 5000);
//lets create a server which triggers the publish stock value (means you are getting the data fron NSYE and after geeting you ssimply triggerd the publish that stock value and after that in pubsub manger you need to emits msg to al the connection which is connected with this redis client but we only added console log logic , but ws logics need to add that place)
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
//create a endpoint which simulates the user 
app.post('/simulate-users', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { userid, stock } = req.body;
        PubSubManager_1.PubSubManager.getInstance().addUserToStock(userid, stock);
        res.status(201).json({
            message: "users and stocks addded",
            success: true
        });
    }
    catch (error) {
        console.log("some error while simulating users in redis channel ", error);
        res.status(500).json({
            message: "Something went wrong",
            success: false
        });
    }
}));
app.post("/publish", (req, res) => {
    try {
        const { stock } = req.body;
        PubSubManager_1.PubSubManager.getInstance().publishMsg(stock);
        res.status(200).json({
            message: "Msg published successfully",
            success: true
        });
    }
    catch (error) {
        console.log("some error while publishing the msg through redis channel ", error);
        res.status(500).json({
            message: "Something went wrong",
            success: false
        });
    }
});
app.listen(3001, () => {
    console.log("server is up running at port no 3001");
});

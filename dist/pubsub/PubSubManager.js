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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PubSubManager = void 0;
const redis_1 = require("redis");
const redisClient = (0, redis_1.createClient)();
const publishClient = (0, redis_1.createClient)();
function creatRedisServer() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield redisClient.connect();
            yield publishClient.connect();
            console.log("connected to redis");
        }
        catch (error) {
            console.log("some error happens in redis connection", error);
        }
    });
}
creatRedisServer();
// it will tracks who all user are subscribing the topics;
class PubSubManager {
    constructor() {
        this.subscription = {};
    }
    static getInstance() {
        if (!PubSubManager.instance) {
            PubSubManager.instance = new PubSubManager();
        }
        return PubSubManager.instance;
    }
    //in this below function we need to add user in particular stock(interested one)
    // and also we need to subscribe the stock in redis (means we need to add that stock into the redis)
    addUserToStock(userid, stock) {
        var _a, _b;
        //check that subscription has this stock ?
        if (!this.subscription[stock]) {
            //addd into the obj
            this.subscription[stock] = [];
        }
        //if already present then add that userId;
        (_a = this.subscription[stock]) === null || _a === void 0 ? void 0 : _a.push(userid);
        //now check the length of stock array if ===1 means we need to subscribe it in redis(new stock)
        if (((_b = this.subscription[stock]) === null || _b === void 0 ? void 0 : _b.length) === 1) {
            redisClient.subscribe(stock, (message) => {
                this.handleMessage(stock, message);
            });
            console.log(`Subscribed to redis channel : ${stock}`);
        }
    }
    handleMessage(stock, message) {
        const users = this.subscription[stock];
        console.log(`Received update for ${stock}: ${message}`);
        console.log(`Notify users:`, users);
    }
    // publish code
    publishMsg(stock) {
        return __awaiter(this, void 0, void 0, function* () {
            //publish the msg 
            yield publishClient.publish(stock, "msg published");
        });
    }
    getUsers() {
        return this.subscription;
    }
}
exports.PubSubManager = PubSubManager;

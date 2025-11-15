import {createClient} from 'redis'
const redisClient= createClient()
const publishClient=createClient()
async function creatRedisServer() {
  try {
    await redisClient.connect();
    await publishClient.connect();
    console.log("connected to redis");
  } catch (error) {
    console.log("some error happens in redis connection", error);
  }
}
creatRedisServer()





// it will tracks who all user are subscribing the topics;
export class PubSubManager{
    private static instance:PubSubManager;
    public subscription:any={};

    private constructor(){
      
    }
    public static getInstance(){
        if(!PubSubManager.instance){
               PubSubManager.instance=new PubSubManager();
        }
        return PubSubManager.instance
    }

    //in this below function we need to add user in particular stock(interested one)
    // and also we need to subscribe the stock in redis (means we need to add that stock into the redis)
    public addUserToStock(userid:string  , stock:string){
       //check that subscription has this stock ?
       if(!this.subscription[stock]){
             //addd into the obj
             this.subscription[stock]=[];
       }
       //if already present then add that userId;
       this.subscription[stock]?.push(userid);
       //now check the length of stock array if ===1 means we need to subscribe it in redis(new stock)
       if(this.subscription[stock]?.length===1){
        redisClient.subscribe(stock , (message)=>{
            this.handleMessage(stock , message);
        });
        console.log(`Subscribed to redis channel : ${stock}`)

       }
     }
     private handleMessage(stock:string , message:string){
        const users=this.subscription[stock];

        console.log(`Received update for ${stock}: ${message}`);
        console.log(`Notify users:`, users);

     }
     // publish code
     public async publishMsg(stock:string){
        //publish the msg 
        await publishClient.publish(stock, "msg published")
     }

     // there is one more logic we need to add i.e unsubscribe the stocks if no users are present

     public getUsers(){
        return this.subscription;
     }
}
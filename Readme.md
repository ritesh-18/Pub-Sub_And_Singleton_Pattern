### PubSub+Singleton pattern

- What is pub/sub?
- Pub/Sub means Publish–Subscribe — a messaging pattern where senders (publishers) send messages to topics, and receivers (subscribers) listen to those topics.
- To get the res(pub) you need to first subscribe it . 
```
Think of it like:

You publish news to a “Sports” channel.

Anyone who subscribes to “Sports” automatically gets the news.

```

```
Technical Definition : 

Pub/Sub is a messaging pattern where publishers send messages to a topic, and subscribers receive messages from that topic without direct communication between them.

```

```bash
# redis-cli
127.0.0.1:6379> SUBSCRIBE app1
1) "subscribe"
2) "app1"
3) (integer) 1
1) "message"
2) "app1"
3) "300.5"  --- open new terminal from there just PUBLISH app1 <price> you will get the value in current terminal from where you sub the <app1>



# redis-cli
127.0.0.1:6379> PUBLISH app1 300.5
(integer) 1
127.0.0.1:6379> 

```

```
redisClient.subscribe(stock, (message) => {
    this.handleMessage(stock, message);
});


The callback function is triggered only when someone publishes a message to that Redis channel.

```

- What if you want to create a system where users can subscribe to the feed of stocks(prices)
- This application will be used by > 1M users
- How would you build this?
- The ans is combination of both websocket and pub/sub
- all the users are connnected with ws and ws need to tell the pub/sub which stocks data they wanted
- Pub/sub is connected with stockexchange api , once the response get it will send to pub/sub and pub/sub will broadcast the msg to relevant ws server.


- Create a PubSubManager class(singleton)
- it keeps track of what all stocks are users on this server interested in.
- It tells the pub sub whenever a ` new stocks ` is added or a stock is removed from the list of interested stocks on that server.
- It relays the events to the right sockets whenever an event is received. 





### How to scale stateless web sockete server?
- We need to use pub/sub to scale this type of system , bcoz we needed some tools which can broadcast the msg.res to the respective ws server.

### How to scale statefull websocket server?
```pgsql
       Clients
          ↓
    Load Balancer  (No sticky sessions required)
    /     |     \
WS-1   WS-2   WS-3   (Stateless)
   ↘     |     ↙
 Shared Redis Cluster (channels, presence, routing)
```
- There is one more method ` sticky system` but this is use when you are dealing with trading , real time game , etc.

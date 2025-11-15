import { PubSubManager } from "./PubSubManager";

//simulating users

// setInterval(() => {
//     PubSubManager.getInstance().addUserToStock(Math.random().toString() , "stock")
//     console.log(PubSubManager.getInstance().getUsers())
// }, 5000);




//lets create a server which triggers the publish stock value (means you are getting the data fron NSYE and after geeting you ssimply triggerd the publish that stock value and after that in pubsub manger you need to emits msg to al the connection which is connected with this redis client but we only added console log logic , but ws logics need to add that place)

import express from 'express'

const app=express();
app.use(express.json());

//create a endpoint which simulates the user 
app.post('/simulate-users' , async(req, res)=>{
    try {
        const {userid , stock}=req.body;
        PubSubManager.getInstance().addUserToStock(userid , stock);
        res.status(201).json({
            message:"users and stocks addded",
            success:true
        })
    } catch (error) {
        console.log("some error while simulating users in redis channel " , error)
        res.status(500).json({
            message:"Something went wrong",
            success:false
        })
    }
   

})

app.post("/publish",async (req, res)=>{
    try {
        const {stock}=req.body;
        await PubSubManager.getInstance().publishMsg(stock)
        res.status(200).json({
            message:"Msg published successfully",
            success:true
        })

    } catch (error) {
        console.log("some error while publishing the msg through redis channel " , error)
        res.status(500).json({
            message:"Something went wrong",
            success:false
        })
    }
})




app.listen(3001, ()=>{
    console.log("server is up running at port no 3001")
})
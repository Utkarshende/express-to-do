import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
dotenv.config();

const app = express();
app.use(express.json());//it is middleware to parse json data
app.use(cors());

const TODO_ITEMS = [
    {
        id:1,
        todoItem: "Buy groceries",
        priority: "High",
        emoji:"🛒",
         isDone:false,
        createdAt:new Date().toISOString()
    },
     {
        id:2,
        todoItem: "Study for exams",
        priority: "Medium",
        emoji:"📚",
         isDone:false,
        createdAt:new Date().toISOString()
    }
];

app.get("/health",(req, res)=>{
res.json({
    success:true,
    message:"Server is healthy"
})
});

app.get("/todos", (req, res) => {
    res.json({
        success: true,
        data:TODO_ITEMS,
        messsage:"To-Do items retrieved successfully"

    });
});


app.post("/todos", (req, res) => {   
    const {todoItem,priority,emoji}=req.body;
    const todoObj={
        id:TODO_ITEMS[TODO_ITEMS.length-1].id+1,
        todoItem:todoItem,
        priority:priority,
        emoji:emoji,
        isDone:false,
        createdAt:new Date().toISOString()
    }
    
     TODO_ITEMS.push(todoObj);
    res.json({
        success: true,
        data:TODO_ITEMS,
            messsage:"To-Do items retrieved successfully"
        });
    });

    app.get("/todos/:id",(req,res)=>{
    const {id}=req.params;
    const todoItem=TODO_ITEMS.find((item)=>{
        if(item.id == id)return item;
    });
    if(todoItem){
        res.json({
            success:true,
            data:todoItem,
            Message:"To-Do item retrieved successfully"
        });
    }
    else{
        res.json({
            success:false,
            Message:"To-Do item not found"
        });
    }
    })
    app.delete("/todos/:id",(req,res)=>{
const {id}= req.params;
const index=TODO_ITEMS.findIndex((item)=> item.id == id);
if (index === -1){
    res.json({
        success:false,
        message:"To-Do item not found"
    })
}
else{
    TODO_ITEMS.splice(index,1);
    res.json({
        success:true,
        message:"To-Do item deleted successfully",
    })
}
})

app.patch("/todos/:id/status",(req,res)=>{
const {id}=req.params;

const index=TODO_ITEMS.findIndex((item)=>item.id ==id);

const {isDone}=req.body;
if (index == -1){
    res.json({
        success:false,
        message:"To-Do item not found"
    })
}
else{
    TODO_ITEMS[index].isDone=isDone;
     res.json({
        success:true,
        message:"To-Do item status updated successfully",
        data:TODO_ITEMS[index]
    });
}
    })

app.put("/todos/:id",(req, res)=>{
const {id}=req.params;

const index=TODO_ITEMS.findIndex((item)=>item.id == id);
if (index ==-1){
     return res.json({
        success:false,
        message:"To-Do item not found"
    });
}
const { todoItem, priority, isDone, emoji } =req.body;

const newObj ={
    todoItem, 
    priority, 
    isDone,
     emoji, 
    id:TODO_ITEMS[index].id, 
    createdAt:TODO_ITEMS[index].createdAt,  
};
TODO_ITEMS[index]=newObj;
res.json({
    success:"true",
    data:newObj,
    message:"To-Do item updated successfully"
    
});
})
app.get("/todos/search", (req, res) =>{
    const { item, priority } = req.query;
    console.log(req.query);
    const filteredItems=TODO_ITEMS.filter((itemObj)=>{
        if(itemObj.todoItem.toLowerCase().includes(item.toLowerCase()) && 
        itemObj.priority.toLowerCase() === priority.toLowerCase()){
            return true;
        }
        return false;
    });
    res.json({
        success:true,
        data:filteredItems,
        message:"To-Do items filtered successfully"
    });
})

const PORT=process.env.PORT || 5004;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
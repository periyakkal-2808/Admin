// const express=require('express')
// const cors=require('cors')
// const mongoose  = require('mongoose')
// require('dotenv').config()
// const PORT=process.env.PORT
// const app=express()
// app.use(cors())
// app.listen(PORT,(req,res)=>{
//     console.log(`server is working http://localhost:${PORT}`)
// })
// const database=[{
//        "orderID":1111,
//        "orderLoc":"salem",
//        "orderStatus":"delivered",
//        "orderpay":"online",
//        "orderName":"selva",
//        "orderPrice":"100000",
//        "orderContact":"1234567890",
//        "orderDate":"10/12/2026",
//        "orderTime":"12.00",
//        "orderShippedDate":"11/12/2026",
//        "orderShippedTime":"12.00",
//        "orderLoc":"salem",
//        "orderTransitDate":"15/12/2026",
//        "orderTransitTime":"12.00",
//        "orderTransitLoc":"salem",
//        "orderProduct":" Apple iPhone",
//        "orderDeliveredDate":"15/12/2026",
//        "orderDeliveredTime":"12.00",
//        "orderProductImage":"",
//        "orderProductDetails":"mobile"
// },
// {
//        "orderID":1112,
//        "orderLoc":"chennai",
//        "orderStatus":"delivered",
//        "orderpay":"cod",
//        "orderName":"karthiga",
//        "orderPrice":"45000",
//        "orderContact":"9876543210",
//        "orderDate":"11/11/2026",
//        "orderTime":"09.00",
//        "orderShippedDate":"12/11/2026",
//        "orderShippedTime":"10.00",
//        "orderLoc":"chennai",
//        "orderTransitDate":"15/11/2026",
//        "orderTransitTime":"2.00",
//        "orderTransitLoc":"chennai",
//        "orderProduct":"laptop",
//        "orderDeliveredDate":"15/11/2026",
//        "orderDeliveredTime":"12.00",
//        "orderProductImage":"",
//        "orderProductDetails":"laptop"
// },
// {
//        "orderID":1113,
//        "orderLoc":"coimbatore",
//        "orderStatus":"on the way",
//        "orderpay":"online",
//        "orderName":"selva",
//        "orderPrice":"4000",
//        "orderContact":"5678912340",
//        "orderDate":"10/10/2026",
//        "orderTime":"1.00",
//        "orderShippedDate":"11/10/2026",
//        "orderShippedTime":"8.00",
//        "orderLoc":"coimbatore",
//        "orderTransitDate":"15/10/2026",
//        "orderTransitTime":"12.00",
//        "orderTransitLoc":"coimbatore",
//        "orderProduct":"airbuds",
//        "orderDeliveredDate":"15/10/2026",
//        "orderDeliveredTime":"12.00",
//        "orderProductImage":"",
//        "orderProductDetails":"airbuds"

// }
// ]
// app.get('/',(req,res)=>{
//     res.json(database)
// })
// app.use(express.json())
// app.post('/',(req,res)=>{
//     console.log(req.body)
// })

// mongoose.connect(process.env.MONGO_URI)
// .then(()=>console.log("MONGODB IS CONNECTED"))
// .catch(()=>console.log("MONGODB ERROR"))

// const userSchema= new mongoose.Schema({
//   stud_id:{
//     type:Number,
//     required:false,
//     unique:true
//   },
//   name:{type:String,default:'name'},
//   email:{type:String,lowercase:false},
//   pass:Number,
//   status:Boolean
// })
// const Item=mongoose.model("Item", userSchema)
// app.post('/add', async (req,res)=>{
//   console.log(req.body);
//   const user=await(Item.create(req.body));
// })
// app.get('/add/:id',async(req,res)=>{
//   const users=await Item.findOne({pass:req.params.id});
//   res.send(users)
// })
// app.get('/add',async(req,res)=>{
//   const users=await Item.find()
//   res.send(users)
// })
// const ProductSchema=new mongoose.Schema({
//   id:Number,
//   name:String,
//   price:Number,
//   desc:String
// })
// const Product=mongoose.model("Product",ProductSchema)
// app.post('/addProduct',(req,res)=>{
//   const post=Product.create(req.body)
// })
// app.get('/addProduct',async(req,res)=>{
//    const prod=await Product.find()
//    res.send(prod)
// })
// app.get('/appProduct/:id',async(req,res)=>{
//   const prod=await Product.findOne({id:req.params.id})
//   res.send(prod)
// } )
// app.put('/addProduct/:id' , async (req,res)=>{
//   const prod=await Product.findOneAndUpdate(
//    {id: req.params.id},
//    req.body,
//     {new:true}
//   )
//   res.json(prod)
// })
// //app.delete('/addProduct/:id' , async (req,res)=>{
//   //const prod=await Product.findOneAndDelete(
//     //{id: req.params.id}
//   //)
//   //res.json(prod)
// //})
// 
// 
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const mongoURI = 'mongodb://speriyakkal5:speriyakkal2808@ac-qm4brpb-shard-00-00.p8fo4fd.mongodb.net:27017,ac-qm4brpb-shard-00-01.p8fo4fd.mongodb.net:27017,ac-qm4brpb-shard-00-02.p8fo4fd.mongodb.net:27017/expenseDB?ssl=true&replicaSet=atlas-egph71-shard-0&authSource=admin';

mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB Connected Successfully!'))
  .catch((err) => console.error('DB Connection Error:', err));

const expenseSchema = new mongoose.Schema({
  id: {
    type: String, 
    required: true, 
    unique: true 
  },
  category: { 
    type: String, 
    required: true
  },
  price: { 
    type: Number, 
    required: true 
  },
  expenseName: { 
    type: String, 
    required: true 
  }
});

const Expense = mongoose.model('Expense', expenseSchema);


app.post('/expenses', async (req, res) => {
  try {
    const newExpense = new Expense(req.body);
    await newExpense.save();
    res.status(201).json({ message: 'Expense Added!', data: newExpense });
  } catch (err) {
    console.error('POST Error:', err.message);
    res.status(400).json({ error: err.message });
  }
});


app.get('/expenses', async (req, res) => {
  try {
    const expenses = await Expense.find();
    res.json(expenses);
  } catch (err) {
    console.error('GET Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});


app.put('/expenses/:id', async (req, res) => {
  try {
    const updated = await Expense.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: 'ID not found' });
    res.json({ message: 'Expense Updated!', data: updated });
  } catch (err) {
    console.error('PUT Error:', err.message);
    res.status(400).json({ error: err.message });
  }
});


app.delete('/expenses/:id', async (req, res) => {
  try {
    const deleted = await Expense.findOneAndDelete({ id: req.params.id });
    if (!deleted) return res.status(404).json({ message: 'ID not found' });
    res.json({ message: 'Expense Deleted!' });
  } catch (err) {
    console.error('DELETE Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log('Server running on port 5000'));

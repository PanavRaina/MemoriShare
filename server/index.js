// We are able to use this type of syntax as we added "type":"module", in our package.json
import express from 'express';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import cors from 'cors'
import postRoutes from './routes/posts.js'
import userRoutes from './routes/users.js'
import dotenv from 'dotenv'

const app = express();
dotenv.config()


app.use(bodyParser.json({limit:"30mb", extended:true}));
app.use(bodyParser.urlencoded({limit:"30mb", extended:true}));
app.use(cors());

app.use('/posts',postRoutes);
app.use('/user',userRoutes);

// const CONNECTION_URL = 'mongodb+srv://Panav:111duplex@cluster0.g4htrzb.mongodb.net/?retryWrites=true&w=majority';

const CONNECTION_URL = 'mongodb://0.0.0.0:27017/';


const PORT = process.env.PORT || 5000;

mongoose.connect(CONNECTION_URL,{ useNewUrlParser:true , useUnifiedTopology: true})
.then(() => app.listen(PORT,function(error){
    if(error)
    {
        console.log("Error",error);
    }
    else 
    {
        console.log(`Server is up and running on port : ${PORT}`)
    }
}) )
.catch((error) => console.log(error))




// mongoose.set('useFindAndModify',false)

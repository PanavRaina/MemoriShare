// We are able to use this type of syntax as we added "type":"module", in our package.json
import express from 'express';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import cors from 'cors'
import postRoutes from './routes/posts.js'

const app = express();

app.use('/posts',postRoutes)

app.use(bodyParser.json({limit:"30mb", extended:true}));
app.use(bodyParser.urlencoded({limit:"30mb", extended:true}));
app.use(cors());


const CONNECTION_URL = 'mongodb+srv://Panav:111duplex@cluster0.g4htrzb.mongodb.net/?retryWrites=true&w=majority';

const PORT = process.env.PORT || 8000;

mongoose.connect(CONNECTION_URL,{ useNewUrlParser:true , useUnifiedTopology: true})

.then(() => app.listen(PORT,function(error){
    if(error)
    {
        console.log("Error",error);
    }
    else 
    {
        console.log("Server is up and running")
    }
}) )
.catch((error) => console.log(message.error))




// mongoose.set('useFindAndModify',false)

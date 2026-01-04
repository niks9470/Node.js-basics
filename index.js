let express =require('express');

var mongoose= require('mongoose');
//call enquiry model
// let enquiryModel=require('./app/models/enquiry.model');
const { enquiryInsert, enquiryList, enquiryDelete, enquiryUpdate} = require('./app/controllers/web/userEnquiryController');
const enquiryRoutes = require('./app/routes/web/enquiryRoutes');
require('dotenv').config();



//connect to mongoose

let app=express();


app.use(express.json());

app.use("/web/api/enquiry",enquiryRoutes)

//http://localhost:8000/web/api/enquiry/enquiry-insert
mongoose.connect(process.env.DBURL).then(()=>{
    console.log("connected to db");
    app.listen(process.env.PORT,()=>{
        console.log(`server is running on port ${process.env.PORT}`);
    });
}).catch((err)=>{
    console.log("error connecting to db", err);
}
);
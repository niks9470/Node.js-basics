let express=require('express');

const{ enquiryInsert,enquiryList,enquiryDelete,enquiryUpdate}=require('../../controllers/web/userEnquiryController');   
const e = require('express');


//create router
let enquiryRoutes=express.Router();



enquiryRoutes.post("/enquiry-insert",enquiryInsert);

enquiryRoutes.get("/enquiry-list",enquiryList)

enquiryRoutes.delete("/enquiry-delete/:id",enquiryDelete)

enquiryRoutes.put("/enquiry-update/:id",enquiryDelete);


module.exports=enquiryRoutes;
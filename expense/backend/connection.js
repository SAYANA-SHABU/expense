const mongoose = require("mongoose");

mongoose.connect(
   
  "mongodb+srv://Sayana:SAYANA28@cluster0.eknc6.mongodb.net/?appName=Cluster0"
)
.then(() => console.log("MongoDB Connected Successfully"))
.catch((err) => console.log(err));
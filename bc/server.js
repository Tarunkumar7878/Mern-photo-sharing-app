const app = require('./src/app');
const connectDB= require('./src/db/db');
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);



const port = process.env.PORT || 3000;

app.listen(port,()=>{
    console.log(`server running on ${port} port`);
}) 

connectDB();
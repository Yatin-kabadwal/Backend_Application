//inluding express module and intialising the application
 const express = require ('express')
 const app = express();

 //variable that stores the port number 
 const port = 3001;
 
 app.get('/',(req, res) => {
    res.send("Hi there how are you all")
 })

 //start your app on the server
 app.listen(port,() => {
    console.log("Application has been started!")
 })

server.on('error', (err) => {
    if(err.code === 'EADDRINUSE'){
        console.error(`Port ${port} is already in use. Please use different Port.` );
    }
    else{
        console.error('Server error:', err)
    }
})
 
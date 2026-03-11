const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
const app = express()
const port = 8080

//db connection 
const dbconnection = require('./config/dbconnection')
// middleware
app.use(cors)
app.use(morgan("dev"))
app.use(express.json())
app.use(express.urlencoded())
app.use('/uploads',express.static('uploads'))

app.use('/',require('./routes/index.routes'))


app.listen(port,()=>{
    console.log(`server start at http://localhost:${port}`)
})
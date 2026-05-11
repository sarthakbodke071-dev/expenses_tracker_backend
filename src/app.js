
const express = require('express');
const cors = require('cors');// cross origin resource sharing   
const morgan = require('morgan');// http request logger middleware

const app = express();
app.use(cors());
app.use(express.json({limit:'10mb'}));
app.use(morgan('dev'));

const userRoutes = require('./routes/user.routes');
const transactionRoutes = require('./routes/transcation.routes');
const spendRoutes = require('./routes/spend.routes');

app.use('/api/users', userRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/spend', spendRoutes);



app.get("/health" , ( req , res , next) => {
    res.status(200).json(
        {
            message : "server is healthy",
            success : true
        }
    )
} )
module.exports = app;
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const predictRoutes = require('./routes/predictRoutes')

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

app.use('/api', predictRoutes);

app.get('/', (req, res) => {
    res.json({
        message: 'Pulsevera API Running',
    });
});

module.exports = app;
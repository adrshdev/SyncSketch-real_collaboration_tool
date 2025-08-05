const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const cors = require('cors');
const {Server} = require('socket.io');

const authRouter = require('./routes/authRoutes');
const boardRouter = require('./routes/boardRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
app.use(express.json());


const corsOptions = {
  origin: 'http://localhost:5173',
  credentials: true,
}

app.use(cors(corsOptions));
app.use('/auth', authRouter);
app.use('/boards', boardRouter);
app.use('/user', userRoutes);

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    credentials: true,
  }
});

io.on('connection', (socket) => {
  console.log('User connected: ', socket.id);
  socket.on('draw', (data) => {
    socket.broadcast.emit('draw', data);
  });
  socket.on('disconnect', () => {
    console.log('User disconnected', socket.id);
  })
});

mongoose.connect('mongodb+srv://adarshjayasankerdev:syncsketch@cluster0.ifqzr6a.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
.then(() => console.log('MongoDB Connected'))
.catch((error) => console.error(error));

server.listen(5000, () => {
  console.log('Server running on Port 5000');
})
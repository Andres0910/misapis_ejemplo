import mongoose from 'mongoose';

let isConnected = false;

const conectarAMongoDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      keepAlive: true,
      serverSelectionTimeoutMS: 5000,
    });
    console.log("✅ Conectado a MongoDB Atlas");
  } catch (error) {
    console.error("❌ Error al conectar MongoDB:", error);
  }
};

const db = mongoose.connection;



db.once('open', ()=>{
    isConnected = true;
})

db.on('disconnected', () =>{
    isConnected = false;
    console.log('Desconectado de MongoDB'.yellow);
})

process.on('SIGINT', async () => {
    await mongoose.connection.close();
    console.log('MongoDB desconectado');
    process.exit(0);
})

export {conectarAMongoDB, isConnected};
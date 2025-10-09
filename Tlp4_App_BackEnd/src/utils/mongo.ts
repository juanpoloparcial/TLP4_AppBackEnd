import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectMongo() {
  if (!env.MONGODB_URI) throw new Error('MONGODB_URI no esta definida');
  await mongoose.connect(env.MONGODB_URI);
  mongoose.connection.on('connected', () => console.log('Se conectó a Mongo Correctamente'));
  mongoose.connection.on('error', err => console.error('Error al conectar con Mongo', err));
}

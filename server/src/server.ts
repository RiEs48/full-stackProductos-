import express  from 'express';
import router from './router';
import db from './config/db';
import colors from 'colors'
import cors, {CorsOptions} from 'cors'
import morgan from 'morgan'
import { or } from 'sequelize';

// conectar a la base de datos 
 async function connetDB() {
    try {
        await db.authenticate()
        db.sync()
        console.log(colors.magenta('Conectado!!!'))
        
    } catch (error) {
        console.log(error)
        console.log(colors.red( 'Hubo un erro al cONECTARSE A LA BASE DE DATOS'))
    }
    
 }
 connetDB()



const server =express();
// leer datos de formuilarios

//  permitir conexiones
const corsOptions : CorsOptions = {
    origin: function(origin, callback) {
        console.log(origin);
        if (origin === process.env.FRONTEND_URL) {
            console.log('Permitir');
            callback(null, true);
        } else if (!origin) {
            console.log('Permitir peticiones sin origen');
            callback(null, true);
            
        }else {
            console.log('Denegar');
            callback(new Error('No permitido por CORS'));
            return;
        }
    }
}
server.use(cors(corsOptions))

server.use(express.json())
server.use(morgan('dev'))
// routing o rutas
server.use('/api/productos',router)


export default server
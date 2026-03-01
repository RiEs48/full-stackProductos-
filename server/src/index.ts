import server from "./server";
import colors from 'colors'

const puerto =process.env.PORT || 4000


server.listen(puerto, ()=>{
console.log(colors.cyan.bold (`REST API en el Puerto ${puerto}`))
})
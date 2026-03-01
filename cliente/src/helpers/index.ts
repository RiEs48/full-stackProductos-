export function formatMoneda(cantidad:number){
    return new Intl.NumberFormat('en-US',{
        style:"currency",
        currency:'USD'
    }).format(cantidad)

}
export function toBoolean(string:string){
return string.toLowerCase()==="true"
}
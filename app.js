const app =Vue.createApp({ //Vue se escribe con la V mayuscula
data(){ //funcion,metodo: que retorna un objeto, y debo ir escrita asin tal cual. y se instancia usando doble corchete
    return{
        Name: 'Carlimar Del Rocio',    
        LastName: 'Rizzi',
        Age: 23,
        favoriteMovie: 'https://youtu.be/uokpV_AkQAc?si=2_h691RALySwUAk7',
        favoriteNumber: 7,
    }
},
methods: {
miEdadEn5Años() {
    const añoNacimiento = 2002;
    const añoBase = 2025;
    const añosFuturo = 5;
    
    const añoFuturo = añoBase + añosFuturo;
    const edadFutura = añoFuturo - añoNacimiento;
    
    return `En el año ${añoFuturo} (5 años después de 2025) tendrás ${edadFutura} años`;
}

}}); // Crear la aplicacion

app.mount('#Me'); //esto es para que vue sepa donde va a estar
// aqui conectamos el js con el html^^^^

// un objeto siempre tiene clave/valor
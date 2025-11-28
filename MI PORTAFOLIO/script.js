// Función para cambiar el color del título    
        function cambiarColor(elemento){
            elemento.style.color = "brown"; // Cambiar el color del texto a rojo
    }

    // Función para restaurar el color original del título  
    function restaurarColor(elemento){
            elemento.style.color = "white"; // Cambiar el color del texto a azul        
    }

    // Obtener el elemento del título por su ID
    const titulo = document.getElementById("portafolio-rodrigo");
            
    // Agregar eventos para cambiar el color cuando se pasa el mouse por encima y restaurar el color cuando se saca el mouse
            
    titulo.addEventListener("mouseover", function () { 
        
        cambiarColor(titulo);
});
titulo.addEventListener("mouseout", function () { 
restaurarColor(titulo);
});
//esta sirve para mostrar un mensaje antes de entrar a la pagina        
alert("¡Hola, bienvenido a mi porfolio :D!");     

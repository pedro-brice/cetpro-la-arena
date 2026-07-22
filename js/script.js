//==================================================//
//              MENÚ PRINCIPAL                      //
//==================================================//

document.addEventListener("DOMContentLoaded", () => {


    // Seleccionar elementos

    const menuToggle =
    document.querySelector(".menu-toggle");


    const menu =
    document.querySelector(".menu");


    // Abrir y cerrar menú móvil

    if (menuToggle && menu) {


        menuToggle.addEventListener("click", () => {


            menu.classList.toggle("activo");


            // Cambiar icono

            const icono =
            menuToggle.querySelector("i");


            if (menu.classList.contains("activo")) {

                icono.classList.remove("fa-bars");

                icono.classList.add("fa-xmark");

            } else {

                icono.classList.remove("fa-xmark");

                icono.classList.add("fa-bars");

            }


        });


    }



    //==================================================//
    //             MENÚ DESPLEGABLE MÓVIL              //
    //==================================================//


    const dropdowns =
    document.querySelectorAll(".dropdown");


    dropdowns.forEach(dropdown => {


        const enlace =
        dropdown.querySelector(":scope > a");


        if (enlace) {


            enlace.addEventListener("click", (e) => {


                // Solo en dispositivos móviles

                if (window.innerWidth <= 992) {


                    e.preventDefault();


                    dropdown.classList.toggle("activo");


                }


            });


        }


    });



    //==================================================//
    //              SUBMENÚ NIVEL 2                    //
    //==================================================//


    const dropdownSub =
    document.querySelectorAll(".dropdown-sub");


    dropdownSub.forEach(dropdown => {


        const enlace =
        dropdown.querySelector(":scope > a");


        if (enlace) {


            enlace.addEventListener("click", (e) => {


                if (window.innerWidth <= 992) {


                    e.preventDefault();


                    dropdown.classList.toggle("activo");


                }


            });


        }


    });



    //==================================================//
    //          CERRAR MENÚ AL HACER CLICK              //
    //==================================================//


    const enlacesMenu =
    document.querySelectorAll(".menu a");


    enlacesMenu.forEach(enlace => {


        enlace.addEventListener("click", () => {


            if (window.innerWidth <= 992) {


                menu.classList.remove("activo");


                if (menuToggle) {


                    const icono =
                    menuToggle.querySelector("i");


                    if (icono) {


                        icono.classList.remove(
                            "fa-xmark"
                        );


                        icono.classList.add(
                            "fa-bars"
                        );


                    }


                }


            }


        });


    });


});


//==================================================//
//              CARRUSEL DEL HERO                   //
//==================================================//


// Seleccionar todas las diapositivas

const slides =
document.querySelectorAll(".slide");


// Variable para controlar la diapositiva actual

let slideActual = 0;


// Tiempo entre cada imagen

const tiempoSlide = 5000;



//==================================================//
//             FUNCIÓN CAMBIAR SLIDE                //
//==================================================//

function cambiarSlide() {


    // Si no existen diapositivas,
    // detener la función

    if (slides.length === 0) {

        return;

    }


    // Quitar clase active
    // de la diapositiva actual

    slides[slideActual]
    .classList.remove("active");


    // Pasar a la siguiente diapositiva

    slideActual++;


    // Si llegamos al final,
    // regresar a la primera

    if (slideActual >= slides.length) {

        slideActual = 0;

    }


    // Activar nueva diapositiva

    slides[slideActual]
    .classList.add("active");


}



//==================================================//
//           CAMBIO AUTOMÁTICO                     //
//==================================================//


if (slides.length > 1) {


    setInterval(

        cambiarSlide,

        tiempoSlide

    );


}

//==================================================//
//          ACORDEÓN DE ESPECIALIDADES              //
//==================================================//


// Seleccionar todos los elementos
// del acordeón

const acordeonItems =
document.querySelectorAll(".acordeon-item");



//==================================================//
//             ABRIR / CERRAR ACORDEÓN              //
//==================================================//


acordeonItems.forEach(item => {


    // Buscar botón del acordeón

    const boton =
    item.querySelector(".acordeon-titulo");


    // Verificar que exista

    if (!boton) {

        return;

    }


    // Evento click

    boton.addEventListener("click", () => {


        // Comprobar si está abierto

        const estaActivo =
        item.classList.contains("activo");


        //==================================================//
        //      CERRAR TODOS LOS ACORDEONES                //
        //==================================================//

        acordeonItems.forEach(otroItem => {

            otroItem.classList.remove("activo");

        });



        //==================================================//
        //       ABRIR EL ACORDEÓN SELECCIONADO             //
        //==================================================//


        // Si estaba cerrado,
        // abrirlo

        if (!estaActivo) {

            item.classList.add("activo");

        }


    });


});



//==================================================//
//                FILTROS                           //
//==================================================//


// Seleccionar botones de filtros

const filtros =
document.querySelectorAll(".filtro");



//==================================================//
//              FUNCIÓN FILTRAR                     //
//==================================================//


filtros.forEach(filtro => {


    filtro.addEventListener("click", () => {


        // Obtener categoría seleccionada

        const categoria =
        filtro.dataset.filtro;


        //==================================================//
        //        CAMBIAR BOTÓN ACTIVO                      //
        //==================================================//


        filtros.forEach(boton => {

            boton.classList.remove("activo");

        });


        filtro.classList.add("activo");



        //==================================================//
        //           MOSTRAR ESPECIALIDADES                 //
        //==================================================//


        acordeonItems.forEach(item => {


            // Si se selecciona "todos"

            if (categoria === "todos") {


                item.classList.remove("oculto");


            } else {


                // Comprobar categoría

                if (
                    item.classList.contains(categoria)
                ) {


                    item.classList.remove("oculto");


                } else {


                    item.classList.add("oculto");


                    // Cerrar si estaba abierto

                    item.classList.remove("activo");


                }


            }


        });


    });


});

//==================================================//
//             BOTÓN VOLVER ARRIBA                  //
//==================================================//


// Seleccionar botón

const btnSubir =
document.getElementById("btn-subir");



//==================================================//
//       MOSTRAR / OCULTAR BOTÓN                    //
//==================================================//


window.addEventListener("scroll", () => {


    // Si el usuario baja más de 400px

    if (window.scrollY > 400) {


        btnSubir.classList.add("visible");


    } else {


        btnSubir.classList.remove("visible");


    }


});



//==================================================//
//          VOLVER AL INICIO                        //
//==================================================//


if (btnSubir) {


    btnSubir.addEventListener("click", () => {


        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });


    });


}



//==================================================//
//          FORMULARIO DE CONTACTO                  //
//==================================================//


// Seleccionar formulario

const formulario =
document.getElementById(
    "formulario-contacto"
);



//==================================================//
//           ENVIAR FORMULARIO                      //
//==================================================//


if (formulario) {


    formulario.addEventListener(
        "submit",
        (evento) => {


        // Evitar recargar la página

        evento.preventDefault();



        // Obtener campos

        const nombre =
        formulario.querySelector(
            'input[type="text"]'
        ).value.trim();


        const correo =
        formulario.querySelector(
            'input[type="email"]'
        ).value.trim();


        const telefono =
        formulario.querySelector(
            'input[type="tel"]'
        ).value.trim();


        const especialidad =
        formulario.querySelector(
            "select"
        ).value;


        const mensaje =
        formulario.querySelector(
            "textarea"
        ).value.trim();



        //==================================================//
        //             VALIDAR CAMPOS                      //
        //==================================================//


        if (
            nombre === "" ||
            correo === "" ||
            mensaje === ""
        ) {


            alert(
                "Por favor, completa los campos obligatorios."
            );


            return;


        }



        //==================================================//
        //       VALIDAR ESPECIALIDAD                      //
        //==================================================//


        if (
            especialidad ===
            "Selecciona una especialidad"
        ) {


            alert(
                "Por favor, selecciona una especialidad."
            );


            return;


        }



        //==================================================//
        //           MENSAJE DE ÉXITO                      //
        //==================================================//


        alert(

            "¡Gracias, " +
            nombre +
            "! Tu mensaje ha sido enviado correctamente. " +
            "Nos pondremos en contacto contigo pronto."

        );



        // Limpiar formulario

        formulario.reset();


    });


}



//==================================================//
//       CERRAR MENÚ AL CAMBIAR TAMAÑO              //
//==================================================//


window.addEventListener(
    "resize",
    () => {


    // Si la pantalla vuelve a escritorio

    if (window.innerWidth > 992) {


        // Cerrar menú

        if (menu) {

            menu.classList.remove(
                "activo"
            );

        }



        // Cerrar submenús

        document
        .querySelectorAll(
            ".dropdown.activo"
        )
        .forEach(elemento => {

            elemento.classList.remove(
                "activo"
            );

        });



        document
        .querySelectorAll(
            ".dropdown-sub.activo"
        )
        .forEach(elemento => {

            elemento.classList.remove(
                "activo"
            );

        });


        // Restaurar icono

        if (menuToggle) {


            const icono =
            menuToggle.querySelector(
                "i"
            );


            if (icono) {


                icono.classList.remove(
                    "fa-xmark"
                );


                icono.classList.add(
                    "fa-bars"
                );


            }


        }


    }


});



//==================================================//
//          NAVEGACIÓN SUAVE                        //
//==================================================//


document
.querySelectorAll(
    'a[href^="#"]'
)
.forEach(enlace => {


    enlace.addEventListener(
        "click",
        function(evento) {


        const destino =
        this.getAttribute("href");


        // Evitar enlaces vacíos

        if (
            destino === "#" ||
            destino === ""
        ) {

            return;

        }



        const elemento =
        document.querySelector(
            destino
        );



        if (elemento) {


            evento.preventDefault();



            elemento.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });


        }


    });


});


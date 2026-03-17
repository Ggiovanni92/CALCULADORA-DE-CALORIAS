const peso = document.getElementById ("peso")
const edad = document.getElementById ("edad")
const altura = document.getElementById ("altura")
// const sexo = document.getElementById ("sexo")
const objetivo = document.getElementById ("objetivo")
const actividad = document.getElementById ("actividad")
const botonesSexo = document.querySelectorAll(".sexo-btn")
let Sexo = ""
botonesSexo.forEach(boton => {
    boton.addEventListener("click", () => {
        botonesSexo.forEach(b => b.classList.remove("activo"))
        boton.classList.add("activo")
        Sexo = boton.dataset.sexo
    })
})



const btnCalcular = document.getElementById ("calcular")
const pResultado = document.getElementById ("resultado")

btnCalcular.addEventListener('click', calcular)

function calcular() {

    const Peso = parseFloat(peso.value)
    const Edad = parseFloat(edad.value)
    const Altura = parseFloat(altura.value)
    const Objetivo = objetivo.value
    const Actividad = parseFloat(actividad.value)

    if( !isNaN(Peso) && !isNaN(Edad) && !isNaN(Altura) && Sexo !== "" && Objetivo !== "" && Actividad > 0){
        let bmr

            if(Sexo === "masculino") {
                bmr = (10 * Peso) + (6.25 * Altura) - (5 * Edad) + 5
            }
            else if(Sexo === "femenino") {
                bmr = (10 * Peso) + (6.25 * Altura) - (5 * Edad) - 161
            }

        let tdee = bmr * Actividad

        let caloriasFinales

            if(Objetivo === "ganar"){
                caloriasFinales = tdee + 400
            }
            else if(Objetivo === "mantener"){
                caloriasFinales = tdee
            }
            else if(Objetivo === "perder"){
                caloriasFinales = tdee - 400
            }

        let alturaM = Altura / 100
        let imc = Peso / (alturaM * alturaM)

        let clasificacion = ""

            if(imc < 18.5) {
                clasificacion = "Bajo peso"
            }
            else if(imc < 25) {
                clasificacion = "Normal"
            }
            else if(imc < 30) {
                clasificacion = "Obesidad"
            }

        pResultado.style.color = "black"
        pResultado.innerHTML = `
            <div class="resultado-box">
                <h2> Calorias Diarias</h2>
                <p class="calorias">${caloriasFinales.toFixed(2)} Kcal</p>
                <h3> IMC</h3>
                <p class="imc">${imc.toFixed(2)} (${clasificacion})</p>
            </div>
            ` 
            // {
            //     constructor(parameters) 
            // }
        // pResultado.innerText = "Tu Resultado de calorias diarias: " + caloriasFinales.toFixed(2) + "Kcal"
    }else{
        pResultado.style = "color:red"
        pResultado.innerText = "Complete todos los campos"
    }  

}

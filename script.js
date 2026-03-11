// FINAL EVALUATION – STUDENT GRADE SYSTEM

// 1. Crear un array llamado grades con al menos 6 notas.
// 2. Crear un array llamado teachers con nombres de profesores.
// 3. Crear un array llamado subjects con materias.

// 4. Obtener los siguientes elementos del HTML:
// gradeInput
// output
// showGradesBtn
// averageBtn
// searchGradeBtn
// teachersBtn
// bestGradeBtn

    let grade= [8, 9, 10, 10, 10, 9];
    let teachers= ["Teacher Carlos ", "Teacher Kevin ", "Miss Analú "];
    let subjects = ["English ", "Computing", "Values"];

    let gradeInput= document.getElementById("gradeInput");
    let div=document.getElementById("output");
    let showGrades= document.getElementById("showGradesBtn");
    let calculateAverage= document.getElementById("averageBtn");
    let searchGrade= document.getElementById("searchGradeBtn");
    let showTeachers= document.getElementById("teachersBtn");
    let highestGradeest= document.getElementById("bestGradeBtn");
    
    


//------------------------------------------------
// FUNCTION 1 – showGrades
//------------------------------------------------
// Mostrar todas las notas.

// Pasos:
// limpiar output
// usar un for para recorrer el array grades
// crear un div por cada nota
// mostrar cada nota dentro del output
    
    output.innerHTML= "";
    showGrades.onclick= function () {
         
    for (let i = 0; i < grade.length; i++) {
        
        if (grade) {
              let item= document.createElement("div");


    
        }

    }
        
    }
    




//------------------------------------------------
// FUNCTION 2 – calculateAverage
//------------------------------------------------
// Calcular el promedio de las notas.

// Pasos:
// limpiar output
// crear variable total = 0
// recorrer grades con un loop
// sumar cada nota usando total +=
// calcular el promedio
// mostrar el promedio en pantalla

    output.textContent="";

    let total=0;

    calculateAverage.onclick= function () {
        for (let i = 0; i < grade.length; i++) {
        const element = grade[i];
        total+=grade[0] / grade[0];
        output.textContent= total;
        
    }

    

        
    }



//------------------------------------------------
// FUNCTION 3 – searchGrade
//------------------------------------------------
// Verificar si una nota existe en el array.

// Pasos:
// limpiar output
// obtener valor del input
// crear variable found = false
// recorrer grades con un loop
// si alguna nota es igual al valor del input
// cambiar found a true
// al final mostrar:
// "Grade found" o "Grade not found"

    




//------------------------------------------------
// FUNCTION 4 – showTeachers
//------------------------------------------------
// Mostrar profesores con su materia.

// Pasos:
// limpiar output
// usar un loop
// crear un div por cada profesor
// mostrar cada teacher junto a su materia
// Ejemplo: "Teacher [Victor] - Materia [Ingles]"

//------------------------------------------------
// FUNCTION 5 – highestGrade
//------------------------------------------------
// Encontrar la nota más alta.

// Pasos:
// limpiar output
// crear variable highest = grades[0] (asignamos el primer valor como nota mayor)
// recorrer cada nota de grades con un loop
// si la nota es mayor que highest
// actualizar highest con ese elemento del array
// mostrar la nota más alta


 output.innerHTML="";
 let highest= grade[0];

 highestGradeest.onclick= function () {
    
    for (let i = 0; i < grade.length; i++) {
        const element = grade[0];
        if (grade > highest) {
             let item= document.createElement("div");
            appendChild("item");
             output.textContent= highestGradeest;
             output.innerHTML="";

            
        }
        
    }



 }

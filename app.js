let docentes = JSON.parse(localStorage.getItem("docentes")) || [];
let asignaturas = JSON.parse(localStorage.getItem("asignaturas")) || [];



if(document.getElementById("formAsignatura")){
document.getElementById("formAsignatura").addEventListener("submit", function(e){
    e.preventDefault();

    let indice = document.getElementById("indiceAsignatura").value;
    let nombre = document.getElementById("nombreAsignatura").value;
    let horas = document.getElementById("horas").value;

    let asignatura = { nombre, horas };

    if(indice === ""){
        asignaturas.push(asignatura);
    } else {
        asignaturas[indice] = asignatura;
    }

    localStorage.setItem("asignaturas", JSON.stringify(asignaturas));
    this.reset();
    mostrarAsignaturas();
});

mostrarAsignaturas();
}

function mostrarAsignaturas(){
    let tabla = document.getElementById("tablaAsignaturas");
    if(!tabla) return;

    tabla.innerHTML = "";
    asignaturas.forEach((a,i)=>{
        tabla.innerHTML += `
        <tr>
            <td>${a.nombre}</td>
            <td>${a.horas}</td>
            <td>
                <button onclick="editarAsignatura(${i})">Editar</button>
                <button onclick="eliminarAsignatura(${i})">Eliminar</button>
            </td>
        </tr>`;
    });
}

function editarAsignatura(i){
    document.getElementById("indiceAsignatura").value = i;
    document.getElementById("nombreAsignatura").value = asignaturas[i].nombre;
    document.getElementById("horas").value = asignaturas[i].horas;
}

function eliminarAsignatura(i){
    asignaturas.splice(i,1);
    localStorage.setItem("asignaturas", JSON.stringify(asignaturas));
    mostrarAsignaturas();
}


if(document.getElementById("formDocente")){
cargarSelect();

document.getElementById("formDocente").addEventListener("submit", function(e){
    e.preventDefault();

    let indice = document.getElementById("indice").value;
    let nombre = document.getElementById("nombre").value;
    let documento = document.getElementById("documento").value;
    let correo = document.getElementById("correo").value;

    let select = document.getElementById("asignaturasSelect");
    let seleccionadas = Array.from(select.selectedOptions).map(o => o.value);

    let docente = { nombre, documento, correo, asignaturas: seleccionadas };

    if(indice === ""){
        docentes.push(docente);
    } else {
        docentes[indice] = docente;
    }

    localStorage.setItem("docentes", JSON.stringify(docentes));
    this.reset();
    mostrarDocentes();
});

mostrarDocentes();
}

function cargarSelect(){
    let select = document.getElementById("asignaturasSelect");
    if(!select) return;

    select.innerHTML = "";
    asignaturas.forEach(a=>{
        select.innerHTML += `<option value="${a.nombre}">${a.nombre}</option>`;
    });
}

function mostrarDocentes(){
    let tabla = document.getElementById("tablaDocentes");
    if(!tabla) return;

    tabla.innerHTML = "";
    docentes.forEach((d,i)=>{
        tabla.innerHTML += `
        <tr>
            <td>${d.nombre}</td>
            <td>${d.documento}</td>
            <td>${d.correo}</td>
            <td>${d.asignaturas.join(", ")}</td>
            <td>
                <button onclick="editarDocente(${i})">Editar</button>
                <button onclick="eliminarDocente(${i})">Eliminar</button>
            </td>
        </tr>`;
    });
}

function editarDocente(i){
    document.getElementById("indice").value = i;
    document.getElementById("nombre").value = docentes[i].nombre;
    document.getElementById("documento").value = docentes[i].documento;
    document.getElementById("correo").value = docentes[i].correo;
}

function eliminarDocente(i){
    docentes.splice(i,1);
    localStorage.setItem("docentes", JSON.stringify(docentes));
    mostrarDocentes();
}
console.log("Mensaje desde main JS");

let te = document.getElementById("te");
/*
te.addEventListener("click", function () {
    alert("Se hizo click sobre el título");
    console.log("Hola " + new Date());
});
*/

te.onclick = () => {
    console.log("Hola " + new Date());

    let h1 = document.getElementById("h1-test-pr1");
    console.log(h1);
    h1.textContent = "Texto cambiado desde JS";
    h1.style.color = "blue";

    let em = document.createElement('em');
    let br = document.createElement("br");

    em.textContent = 'Este es un elemento nuevo';
    em.setAttribute("id", "em-1");

    h1.appendChild(br);
    h1.appendChild(em);

    em.style.background = "#00ff00";
    document.getElementById("em-1").style.color = "#ff0000";

    let p = document.createElement("p");
    p.textContent = "Hola este es un nuevo párrafo";
    p.setAttribute("class", "title-1");
    document.body.appendChild(p);

    let ebc = document.getElementsByClassName("title-1");
    console.log(ebc);
    for (const e in ebc) {
        console.log(ebc[e]);
        ebc[e].style.background = "#0000ff";
    }



}

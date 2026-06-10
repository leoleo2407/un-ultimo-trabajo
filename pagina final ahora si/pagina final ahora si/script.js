const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("activo");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("activo");
        }
    });
});

const frase = [
    "Que apesar de todo hay muchas personas que les agarre mucho cariño y les deseo lo mejor a cada uno de ustedes que cumplan lo que desean y que a pesar de todo los quiero y algún día voy a extrañar esta época bueno esta etapa cada etapa que son etapas tenemos que pasar y no voy a olvidar a nadie los aprecio",
    "Fue un grupo muy bonito, aún que a aveces teníamos complicaciones en algunas cosas pero siempre supimos salir adelante, solo con algunos me puse llevar más pero todos son muy buenas personas, es un grupo muy bueno ya que hay muchos inteligentes. Me llevo algo de cada uno 6A ",
    "Espero que les vaya super bien en cada cosa que se propongan, sé que llegarán muy lejos, apesar de que no llegue a convivir con todos, se qué son grandes personas y espero de todo corazón que cumplan cada una de sus metas. Xoxo",
    "Espero cumplan sus propósitos y puedan seguir haciendo lo que les gusta, llévense todos los recuerdos bonitos que vivieron, dejen los malos y sigan creando más recuerdos bonitos, denla todaa.",
    "Les deseo lo mejor, que sean buenas personas y que les vaya muy bien, no compartí momentos con todos, sin embargo agradezco por haber sido un gran grupo “acomedido” y confiable",
    "Les deseo a todos una vida llena de alegría, éxito y personas que los acompañen, sigan sus sueños. Deseo que cuando recuerden esta etapa sea con cariño. Feliz vida.",
    "Les deseo lo mejor en su futuro chicos, échenle ganas siempre, no se desanimen. Las cosas siempre mejoran con el tiempo, todos llevan su propio ritmo♡",
    "Mucho exito a todos y que luchen por lo que desean y siempre busquen ese propósito para seguir adelante cada día",
    "Mucha suerte a todos éxitos en lo que son sus metas y sus sueños que se cumplan y les deseo lo mejor a todos.",
    "Los quieroo muchooo, espero que tengan mucho dinero y que consigan una casa propia",
    "Les dejo mucho éxito y que sus metas se cumpla",
    "Quizá ahora no eres la persona que quieres ser, pero estás muy lejos de la persona que algún día fuiste. Los quiero mucho, y les deseo que nunca dejen de luchar por aquello que los apasiona.",
];

function mostrarFrase (){
    let numero = Math.floor(Math.random() * frase.length);
    
    document.getElementById("frase").textContent =
    `${frase[numero]}`; 
}
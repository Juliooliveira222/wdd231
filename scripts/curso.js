const courses = [
    {
        subject: "CSE",
        number: 110,
        title: "Programming Building Blocks",
        credits: 2,
        completed: true,
        description:
            "Introdução à programação utilizando lógica e resolução de problemas."
    },

    {
        subject: "CSE",
        number: 111,
        title: "Programming with Functions",
        credits: 2,
        completed: true,
        description:
            "Utilização de funções para criação de programas mais organizados."
    },

    {
        subject: "CSE",
        number: 210,
        title: "Programming with Classes",
        credits: 2,
        completed: true,
        description:
            "Programação orientada a objetos utilizando classes e herança."
    },

    {
        subject: "WDD",
        number: 130,
        title: "Web Fundamentals",
        credits: 2,
        completed: true,
        description:
            "Criação de páginas web com HTML e CSS."
    },

    {
        subject: "WDD",
        number: 131,
        title: "Dynamic Web Fundamentals",
        credits: 2,
        completed: true,
        description:
            "Introdução ao JavaScript e páginas dinâmicas."
    },

    {
        subject: "WDD",
        number: 231,
        title: "Web Frontend Development I",
        credits: 2,
        completed: false,
        description:
            "Desenvolvimento Front-End moderno utilizando HTML, CSS e JavaScript."
    }
];

const courseContainer =
    document.querySelector("#cursos-lista");

const totalCredits =
    document.querySelector("#total-creditos");

const courseDialog =
    document.querySelector("#infos-do-curso");

function displayCourses(courseList)
{
    courseContainer.innerHTML = "";

    courseList.forEach(course =>
    {
        const button =
            document.createElement("button");

        button.classList.add("course");

        if (course.completed)
        {
            button.classList.add("completed");
        }

        button.textContent =
            `${course.subject} ${course.number}`;

        button.addEventListener(
            "click",
            () => displayCourseDetails(course)
        );

        courseContainer.appendChild(button);
    });

    updateCredits(courseList);
}

function updateCredits(courseList)
{
    const credits =
        courseList.reduce(
            (total, course) =>
                total + course.credits,
            0
        );

    totalCredits.textContent =
        `Total de Créditos: ${credits}`;
}

function displayCourseDetails(course)
{
    courseDialog.innerHTML = `
        <h2>${course.subject} ${course.number}</h2>

        <p>
            <strong>${course.title}</strong>
        </p>

        <p>
            Créditos: ${course.credits}
        </p>

        <p>
            ${course.description}
        </p>

        <br>

        <button id="closeDialog">
            Fechar
        </button>
    `;

    courseDialog.showModal();

    document
        .querySelector("#closeDialog")
        .addEventListener(
            "click",
            () => courseDialog.close()
        );
}

// Mostrar todos inicialmente

displayCourses(courses);

// Botão Todos

document
    .querySelector("#todos")
    .addEventListener("click", () =>
    {
        displayCourses(courses);
    });

// Botão CSE

document
    .querySelector("#cse")
    .addEventListener("click", () =>
    {
        const filtered =
            courses.filter(course =>
                course.subject === "CSE"
            );

        displayCourses(filtered);
    });

// Botão WDD

document
    .querySelector("#wdd")
    .addEventListener("click", () =>
    {
        const filtered =
            courses.filter(course =>
                course.subject === "WDD"
            );

        displayCourses(filtered);
    });
const currentYear = document.querySelector("#year");
const lastModified = document.querySelector("#modified");

currentYear.textContent =
`© ${new Date().getFullYear()} JJ Impressão 3D`;

lastModified.textContent =
`Last Modified: ${document.lastModified}`;
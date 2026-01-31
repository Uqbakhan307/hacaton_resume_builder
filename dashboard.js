let user = JSON.parse(localStorage.getItem("loggedUser"));
// if(!user){
//     window.location.href="login.html";
// }

function saveResume(){
    let resume = {
        name: name.value,
        father: father.value,
        email: email.value,
        phone: phone.value,
        place: place.value,
        qualification: qualification.value,
        experience: experience.value,
        skills: skills.value,
        github: github.value,
        linkedin: linkedin.value,
        about: about.value,
        projects: projects.value
    };

    localStorage.setItem("resume_"+user.email, JSON.stringify(resume));
    alert("Resume Saved ✅");
    showPreview();
}

function showPreview(){
    let data = JSON.parse(localStorage.getItem("resume_"+user.email));
    if(!data) return;

    resumePreview.innerHTML = `
    <h2>${data.name}</h2>
    <p><b>Father:</b> ${data.father}</p>
    <p><b>Email:</b> ${data.email}</p>
    <p><b>Phone:</b> ${data.phone}</p>
    <p><b>Location:</b> ${data.place}</p>
    <hr>
    <p><b>Qualification:</b> ${data.qualification}</p>
    <p><b>Experience:</b> ${data.experience}</p>
    <p><b>Skills:</b> ${data.skills}</p>
    <p><b>Projects:</b> ${data.projects}</p>
    <p><b>About:</b> ${data.about}</p>
    <p><b>GitHub:</b> ${data.github}</p>
    <p><b>LinkedIn:</b> ${data.linkedin}</p>
    `;

    formSection.classList.add("d-none");
    previewSection.classList.remove("d-none");
}

function showForm(){
    previewSection.classList.add("d-none");
    formSection.classList.remove("d-none");
}

function downloadResume(){
    window.print();
}

function logout(){
    localStorage.removeItem("loggedUser");
    window.location.href="login.html";
}
function logout(){
    localStorage.removeItem("loggedUser");
    window.location.href = "signup.html";
}
showPreview();

function toggleTheme(){
    document.body.classList.toggle("dark");
    localStorage.setItem("theme",
      document.body.classList.contains("dark") ? "dark" : "light"
    );
}

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
}

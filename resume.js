// script.js
document.getElementById('createResume').addEventListener('click', function() {
    // Get user inputs
    const name = document.getElementById('name').value;
    const title = document.getElementById('title').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const summary = document.getElementById('summary').value;
    const skills = document.getElementById('skills').value.split(',').map(s => s.trim());
    const experience = document.getElementById('experience').value.split('\n').map(e => e.trim());
    const education = document.getElementById('education').value.split('\n').map(e => e.trim());

    // Build Resume HTML
    const resumeHTML = `
        <h2>${name}</h2>
        <h3>${title}</h3>
        <p><strong>Email:</strong> ${email} | <strong>Phone:</strong> ${phone}</p>
        <hr>
        <h3>Professional Summary</h3>
        <p>${summary}</p>
        <h3>Skills</h3>
        <ul>
            ${skills.map(skill => `<li>${skill}</li>`).join('')}
        </ul>
        <h3>Experience</h3>
        <ul>
            ${experience.map(exp => `<li>${exp}</li>`).join('')}
        </ul>
        <h3>Education</h3>
        <ul>
            ${education.map(ed => `<li>${ed}</li>`).join('')}
        </ul>
    `;

    // Show the resume
    document.getElementById('resumeOutput').innerHTML = resumeHTML;
});

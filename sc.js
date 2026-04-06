
var photoSrc = null;

// Photo upload
document.getElementById("photoBox").onclick = function () {
  document.getElementById("photoInput").click();
};
document.getElementById("photoInput").onchange = function (e) {
  var file = e.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function (ev) {
    photoSrc = ev.target.result;
    document.getElementById("photoPreview").src = photoSrc;
    document.getElementById("photoPreview").classList.remove("hidden");
    document.getElementById("photoText").style.display = "none";
  };
  reader.readAsDataURL(file);
};

// Form submit
document.getElementById("profileForm").onsubmit = function (e) {
  e.preventDefault();
  var valid = true;
  document.querySelectorAll(".error").forEach(function (el) { el.innerText = ""; });

  var name = document.getElementById("name").value.trim();
  if (name.length < 3) {
    document.getElementById("nameError").innerText = "Please enter a valid name (at least 3 characters)";
    valid = false;
  }

  var title = document.getElementById("title").value.trim();
  if (title.length < 2) {
    document.getElementById("titleError").innerText = "Please enter your job title or role";
    valid = false;
  }

  var dob = document.getElementById("dob").value;
  if (!dob) {
    document.getElementById("dobError").innerText = "Please select your date of birth";
    valid = false;
  }

  var gender = document.querySelector('input[name="gender"]:checked');
  if (!gender) {
    document.getElementById("genderError").innerText = "Please select your gender";
    valid = false;
  }

  var email = document.getElementById("email").value.trim();
  if (!email.includes("@") || !email.includes(".")) {
    document.getElementById("emailError").innerText = "Please enter a valid email address (e.g. name@example.com)";
    valid = false;
  }

  var mobile = document.getElementById("mobile").value.trim();
  if (mobile.length !== 10 || isNaN(mobile)) {
    document.getElementById("mobileError").innerText = "Please enter a valid 10-digit mobile number";
    valid = false;
  }

  var address = document.getElementById("address").value.trim();
  if (address.length < 10) {
    document.getElementById("addressError").innerText = "Please enter your full address (at least 10 characters)";
    valid = false;
  }

  var skills = document.querySelectorAll('input[name="skills"]:checked');
  if (skills.length === 0) {
    document.getElementById("skillsError").innerText = "Please select at least one skill";
    valid = false;
  }

  var education = document.getElementById("education").value;
  if (education === "") {
    document.getElementById("educationError").innerText = "Please select your education level";
    valid = false;
  }

  var summary = document.getElementById("summary").value.trim();
  if (summary.length < 20) {
    document.getElementById("summaryError").innerText = "Please write a profile summary (at least 20 characters)";
    valid = false;
  }

  if (!valid) {
    var firstErr = document.querySelector(".error:not(:empty)");
    if (firstErr) firstErr.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  // Gather values
  var skillList = [];
  skills.forEach(function (s) { skillList.push("<li>" + s.value + "</li>"); });
  var linkedin = document.getElementById("linkedin").value;
  var github = document.getElementById("github").value;
  var languages = document.getElementById("languages").value;
  var experience = document.getElementById("experience").value;
  var projects = document.getElementById("projects").value;
  var certifications = document.getElementById("certifications").value;
  var hobbies = document.getElementById("hobbies").value;

  // Photo HTML
  var photoHTML = "";
  if (photoSrc) {
    photoHTML = '<img src="' + photoSrc + '" class="resume-photo" alt="Profile Photo">';
  }

  // Build resume
  var resumeHTML = '<div class="resume">' +
    '<div class="resume-header">' +
      photoHTML +
      '<div>' +
        '<h1>' + name + '</h1>' +
        '<div class="resume-title">' + title + '</div>' +
        '<div class="resume-contact">' +
          email + ' | ' + mobile + '<br>' +
          (linkedin ? linkedin : '') + (github ? ' | ' + github : '') +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="resume-section">' +
      '<h3>Profile</h3>' +
      '<p>' + summary + '</p>' +
    '</div>' +

    '<div class="resume-section">' +
      '<h3>Skills</h3>' +
      '<ul>' + skillList.join("") + '</ul>' +
    '</div>' +

    '<div class="resume-section">' +
      '<h3>Education</h3>' +
      '<p>' + education + '</p>' +
    '</div>';

  if (experience.trim()) {
    resumeHTML += '<div class="resume-section">' +
      '<h3>Experience</h3>' +
      '<p>' + experience.replace(/\n/g, '<br>') + '</p>' +
    '</div>';
  }

  if (projects.trim()) {
    resumeHTML += '<div class="resume-section">' +
      '<h3>Projects</h3>' +
      '<p>' + projects.replace(/\n/g, '<br>') + '</p>' +
    '</div>';
  }

  if (certifications.trim()) {
    resumeHTML += '<div class="resume-section">' +
      '<h3>Certifications</h3>' +
      '<p>' + certifications.replace(/\n/g, '<br>') + '</p>' +
    '</div>';
  }

  resumeHTML += '<div class="resume-section">' +
    '<h3>Personal Details</h3>' +
    '<p>DOB: ' + dob + '</p>' +
    '<p>Gender: ' + gender.value + '</p>' +
    '<p>Address: ' + address + '</p>' +
    (languages ? '<p>Languages: ' + languages + '</p>' : '') +
  '</div>';

  if (hobbies.trim()) {
    resumeHTML += '<div class="resume-section">' +
      '<h3>Hobbies & Interests</h3>' +
      '<p>' + hobbies + '</p>' +
    '</div>';
  }

  resumeHTML += '</div>';

  document.getElementById("profileDisplay").innerHTML = resumeHTML;
  document.getElementById("formSection").classList.add("hidden");
  document.getElementById("resumeSection").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// Edit button - go back to form
document.getElementById("editBtn").onclick = function () {
  document.getElementById("resumeSection").classList.add("hidden");
  document.getElementById("formSection").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// Download as PDF
document.getElementById("downloadBtn").onclick = function () {
  var resumeEl = document.getElementById("profileDisplay");
  var nameVal = document.getElementById("name").value.trim() || "Resume";
  var fileName = nameVal.replace(/\s+/g, "_") + "_Resume.pdf";

  var opt = {
    margin: 0.4,
    filename: fileName,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" }
  };

  var btn = document.getElementById("downloadBtn");
  btn.innerText = "⏳ Generating...";
  btn.disabled = true;

  html2pdf().set(opt).from(resumeEl).save().then(function () {
    btn.innerText = "📥 Download PDF";
    btn.disabled = false;
  });
};
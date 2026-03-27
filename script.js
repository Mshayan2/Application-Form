let currentStep = 1;

const form = document.getElementById("applicationForm");
const stepText = document.getElementById("stepText");
const progressFill = document.getElementById("progressFill");
const dynamicFields = document.getElementById("dynamicFields");
const summaryBox = document.getElementById("summaryBox");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");

const formData = {
  fullName: "",
  email: "",
  country: "",
  category: "",
  motivation: "",
  passportNumber: "",
  purposeOfTravel: "",
  budgetConfirmed: false
};

loadSavedData();
showStep();

nextBtn.addEventListener("click", function () {
  saveCurrentValues();

  if (validateStep(currentStep)) {
    currentStep++;

    if (currentStep === 3) {
      createDynamicFields();
    }

    if (currentStep === 4) {
      createSummary();
    }

    showStep();
  }
});

prevBtn.addEventListener("click", function () {
  saveCurrentValues();

  if (currentStep > 1) {
    currentStep--;

    if (currentStep === 3) {
      createDynamicFields();
    }

    showStep();
  }
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  saveCurrentValues();

  if (validateStep(3)) {
    localStorage.setItem("multiStepFormData", JSON.stringify(formData));
    localStorage.setItem("multiStepSubmittedData", JSON.stringify(formData));
    window.location.href = "thank-you.html";
  }
});

function showStep() {
  const allSteps = document.querySelectorAll(".step");

  allSteps.forEach(function (step) {
    step.classList.remove("active");
  });

  document.getElementById("step" + currentStep).classList.add("active");

  stepText.innerText = "Step " + currentStep + " of 4";
  progressFill.style.width = (currentStep / 4) * 100 + "%";

  if (currentStep === 1) {
    prevBtn.style.display = "none";
  } else {
    prevBtn.style.display = "inline-block";
  }

  if (currentStep === 4) {
    nextBtn.style.display = "none";
    submitBtn.style.display = "inline-block";
  } else {
    nextBtn.style.display = "inline-block";
    submitBtn.style.display = "none";
  }
}

function saveCurrentValues() {
  formData.fullName = document.getElementById("fullName").value.trim();
  formData.email = document.getElementById("email").value.trim();
  formData.country = document.getElementById("country").value.trim();

  const category = document.querySelector('input[name="category"]:checked');
  formData.category = category ? category.value : "";

  const motivation = document.getElementById("motivation");
  const passportNumber = document.getElementById("passportNumber");
  const purposeOfTravel = document.getElementById("purposeOfTravel");
  const budgetConfirmed = document.getElementById("budgetConfirmed");

  formData.motivation = motivation ? motivation.value.trim() : "";
  formData.passportNumber = passportNumber ? passportNumber.value.trim() : "";
  formData.purposeOfTravel = purposeOfTravel ? purposeOfTravel.value.trim() : "";
  formData.budgetConfirmed = budgetConfirmed ? budgetConfirmed.checked : false;

  localStorage.setItem("multiStepFormData", JSON.stringify(formData));
}

function validateStep(step) {
  clearErrors();

  if (step === 1) {
    let ok = true;

    if (formData.fullName === "") {
      document.getElementById("fullNameError").innerText = "Full name is required";
      ok = false;
    }

    if (formData.email === "") {
      document.getElementById("emailError").innerText = "Email is required";
      ok = false;
    } else if (!formData.email.includes("@") || !formData.email.includes(".")) {
      document.getElementById("emailError").innerText = "Enter valid email";
      ok = false;
    }

    if (formData.country === "") {
      document.getElementById("countryError").innerText = "Country is required";
      ok = false;
    }

    return ok;
  }

  if (step === 2) {
    if (formData.category === "") {
      document.getElementById("categoryError").innerText = "Please select category";
      return false;
    }

    return true;
  }

  if (step === 3) {
    let ok = true;

    if (formData.category === "Fully Funded" && formData.motivation === "") {
      document.getElementById("motivationError").innerText = "Motivation is required";
      ok = false;
    }

    if (formData.category === "Invitation Letter") {
      if (formData.passportNumber === "") {
        document.getElementById("passportNumberError").innerText = "Passport number is required";
        ok = false;
      }

      if (formData.purposeOfTravel === "") {
        document.getElementById("purposeOfTravelError").innerText = "Purpose of travel is required";
        ok = false;
      }
    }

    if (formData.category === "Self-Funded" && formData.budgetConfirmed === false) {
      document.getElementById("budgetConfirmedError").innerText = "Please confirm your budget";
      ok = false;
    }

    return ok;
  }

  return true;
}

function clearErrors() {
  const errors = document.querySelectorAll(".error");

  errors.forEach(function (item) {
    item.innerText = "";
  });
}

function createDynamicFields() {
  saveCurrentValues();
  dynamicFields.innerHTML = "";

  if (formData.category === "Fully Funded") {
    dynamicFields.innerHTML = `
      <label>Motivation</label>
      <textarea id="motivation" placeholder="Write your motivation here">${formData.motivation}</textarea>
      <small class="error" id="motivationError"></small>
    `;
  }

  if (formData.category === "Invitation Letter") {
    dynamicFields.innerHTML = `
      <label>Passport Number</label>
      <input type="text" id="passportNumber" placeholder="Enter passport number" value="${formData.passportNumber}">
      <small class="error" id="passportNumberError"></small>

      <label>Purpose of travel</label>
      <textarea id="purposeOfTravel" placeholder="Write purpose of travel">${formData.purposeOfTravel}</textarea>
      <small class="error" id="purposeOfTravelError"></small>
    `;
  }

  if (formData.category === "Self-Funded") {
    dynamicFields.innerHTML = `
      <div class="checkbox-row">
        <input type="checkbox" id="budgetConfirmed" ${formData.budgetConfirmed ? "checked" : ""}>
        <label for="budgetConfirmed">I confirm my budget</label>
      </div>
      <small class="error" id="budgetConfirmedError"></small>
    `;
  }
}

function createSummary() {
  saveCurrentValues();

  let html = "";
  html += `<div class="summary-item"><strong>Full Name:</strong> ${formData.fullName}</div>`;
  html += `<div class="summary-item"><strong>Email:</strong> ${formData.email}</div>`;
  html += `<div class="summary-item"><strong>Country:</strong> ${formData.country}</div>`;
  html += `<div class="summary-item"><strong>Category:</strong> ${formData.category}</div>`;

  if (formData.category === "Fully Funded") {
    html += `<div class="summary-item"><strong>Motivation:</strong> ${formData.motivation}</div>`;
  }

  if (formData.category === "Invitation Letter") {
    html += `<div class="summary-item"><strong>Passport Number:</strong> ${formData.passportNumber}</div>`;
    html += `<div class="summary-item"><strong>Purpose of travel:</strong> ${formData.purposeOfTravel}</div>`;
  }

  if (formData.category === "Self-Funded") {
    html += `<div class="summary-item"><strong>Budget confirmation:</strong> ${formData.budgetConfirmed ? "Yes" : "No"}</div>`;
  }

  summaryBox.innerHTML = html;
}

function loadSavedData() {
  const savedData = localStorage.getItem("multiStepFormData");

  if (savedData) {
    const oldData = JSON.parse(savedData);

    formData.fullName = oldData.fullName || "";
    formData.email = oldData.email || "";
    formData.country = oldData.country || "";
    formData.category = oldData.category || "";
    formData.motivation = oldData.motivation || "";
    formData.passportNumber = oldData.passportNumber || "";
    formData.purposeOfTravel = oldData.purposeOfTravel || "";
    formData.budgetConfirmed = oldData.budgetConfirmed || false;
  }

  document.getElementById("fullName").value = formData.fullName;
  document.getElementById("email").value = formData.email;
  document.getElementById("country").value = formData.country;

  const allCategories = document.querySelectorAll('input[name="category"]');

  allCategories.forEach(function (radio) {
    if (radio.value === formData.category) {
      radio.checked = true;
    }
  });
}

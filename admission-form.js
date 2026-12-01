/* ===============================
   STEP NAVIGATION
================================ */
const steps = document.querySelectorAll(".form-step");
const nextBtns = document.querySelectorAll(".btn-next");
const backBtns = document.querySelectorAll(".btn-back");
const stepIndicators = document.querySelectorAll(".form-steps-indicator .step");

let currentStep = 0;

function showStep(index) {
  steps.forEach((step, i) => {
    step.classList.toggle("active", i === index);
    stepIndicators[i].classList.toggle("active", i === index);
  });
}

const validateCurrentStep = () => {
  const step = steps[currentStep];
  if (!step) return true;
  const requiredFields = step.querySelectorAll("input[required], select[required], textarea[required]");
  for (const field of requiredFields) {
    if (!field.checkValidity()) {
      field.reportValidity();
      return false;
    }
  }
  return true;
};

nextBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    if (!validateCurrentStep()) {
      return;
    }
    if (currentStep < steps.length - 1) {
      currentStep++;
      showStep(currentStep);
    }
  });
});

backBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    if (currentStep > 0) {
      currentStep--;
      showStep(currentStep);
    }
  });
});

/* ===============================
   CAPTCHA VERIFICATION
================================ */
const mobileInput = document.getElementById("mobile");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const captchaQuestion = document.getElementById("captchaQuestion");
const captchaAnswer = document.getElementById("captchaAnswer");
const captchaRefresh = document.getElementById("captchaRefresh");
const captchaStatus = document.getElementById("captchaStatus");
const step1NextBtn = document.querySelector('[data-step="1"] .btn-next');

let captchaResult = 0;

const generateCaptcha = () => {
  const a = Math.floor(Math.random() * 8) + 2;
  const b = Math.floor(Math.random() * 7) + 3;
  captchaResult = a + b;
  if (captchaQuestion) {
    captchaQuestion.textContent = `Solve: ${a} + ${b} = ?`;
  }
  if (captchaAnswer) {
    captchaAnswer.value = "";
  }
  if (captchaStatus) {
    captchaStatus.textContent = "";
  }
};

const isCaptchaValid = () => {
  const answer = captchaAnswer ? captchaAnswer.value.trim() : "";
  const answerValue = parseInt(answer, 10);
  return Number.isInteger(answerValue) && answerValue === captchaResult;
};

const isStep1Valid = () => {
  const mobile = mobileInput ? mobileInput.value.trim() : "";
  const name = nameInput ? nameInput.value.trim() : "";
  const email = emailInput ? emailInput.value.trim() : "";
  const course = courseInput ? courseInput.value.trim() : "";
  return name.length > 1 && mobile.length === 10 && email.includes("@") && course && isCaptchaValid();
};

const updateStep1State = () => {
  if (!step1NextBtn) return;
  const ok = isStep1Valid();
  const captchaOk = isCaptchaValid();
  step1NextBtn.disabled = !ok;
  step1NextBtn.style.opacity = ok ? "1" : "0.6";
  if (captchaStatus) {
    if (!captchaAnswer || captchaAnswer.value.trim() === "") {
      captchaStatus.textContent = "";
      captchaStatus.classList.remove("is-error");
    } else if (captchaOk) {
      captchaStatus.textContent = "Verified";
      captchaStatus.classList.remove("is-error");
    } else {
      captchaStatus.textContent = "Please solve the captcha correctly.";
      captchaStatus.classList.add("is-error");
    }
  }
};

if (captchaRefresh) {
  captchaRefresh.addEventListener("click", () => {
    generateCaptcha();
    updateStep1State();
  });
}

[nameInput, emailInput, mobileInput, courseInput, captchaAnswer].forEach((field) => {
  if (!field) return;
  field.addEventListener("input", updateStep1State);
  field.addEventListener("change", updateStep1State);
});

generateCaptcha();
updateStep1State();

/* ===============================
   FORM SUBMIT (FINAL)
================================ */
const admissionForm = document.getElementById("admissionForm");
const admissionStatus = document.getElementById("admissionStatus");

if (admissionForm) {
  admissionForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validateCurrentStep()) {
      return;
    }

    const formData = new FormData(admissionForm);
    const payload = Object.fromEntries(formData.entries());

    if (admissionStatus) {
      admissionStatus.classList.remove("is-error");
      admissionStatus.textContent = "Submitting...";
    }

    try {
      const response = await fetch(admissionForm.action || "/api/admission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        mode: "cors"
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        throw new Error(data.message || "Submission failed.");
      }
      if (admissionStatus) {
        admissionStatus.textContent = data.message || "Application submitted successfully.";
      }
      admissionForm.reset();
      generateCaptcha();
      updateStep1State();
      currentStep = 0;
      showStep(currentStep);
    } catch (error) {
      if (admissionStatus) {
        admissionStatus.classList.add("is-error");
        admissionStatus.textContent = "Could not submit right now. Please try again later.";
      }
    }
  });
}

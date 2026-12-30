// CredVault - Frontend Page Controllers

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;

  if (page === "request") initRequestPage();
  if (page === "track") initTrackPage();
  if (page === "verify") initVerifyPage();
  if (page === "admin-login") initAdminLoginPage();
  if (page === "admin-applications") initAdminApplicationsPage();
  if (page === "admin-certificates") initAdminCertificatesPage();
});

/* ---------- Helpers ---------- */

function statusBadgeClass(status) {
  const key = status.toLowerCase().replace(/\s+/g, "-");
  return `badge badge-${key}`;
}

function setFieldError(inputEl, errorEl, message) {
  if (errorEl) errorEl.textContent = message;
  if (inputEl) {
    if (message) {
      inputEl.classList.add("is-invalid");
    } else {
      inputEl.classList.remove("is-invalid");
    }
  }
}

function requireAdminAuth() {
  if (sessionStorage.getItem(STORAGE_KEYS.ADMIN_AUTH) !== "true") {
    window.location.href = "../login/index.html";
    return false;
  }
  return true;
}

function setupLogoutButton() {
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      sessionStorage.removeItem(STORAGE_KEYS.ADMIN_AUTH);
      window.location.href = "../login/index.html";
    });
  }
}

/* ---------- 1. Request Certificate Page (/request) ---------- */

function initRequestPage() {
  const stateSelect = document.getElementById("state");
  INDIAN_STATES.forEach((state) => {
    const opt = document.createElement("option");
    opt.value = state;
    opt.textContent = state;
    stateSelect.appendChild(opt);
  });

  const form = document.getElementById("requestForm");
  const successBox = document.getElementById("successBox");
  const generatedIdEl = document.getElementById("generatedAppId");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    successBox.classList.add("hidden");

    const nameInput = document.getElementById("name");
    const phoneInput = document.getElementById("phone");
    const cityInput = document.getElementById("city");
    const genderChecked = document.querySelector('input[name="gender"]:checked');

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const city = cityInput.value.trim();
    const state = stateSelect.value;

    let isValid = true;

    if (!name) {
      setFieldError(nameInput, document.getElementById("nameError"), "Name is required.");
      isValid = false;
    } else {
      setFieldError(nameInput, document.getElementById("nameError"), "");
    }

    if (!phone) {
      setFieldError(phoneInput, document.getElementById("phoneError"), "Phone number is required.");
      isValid = false;
    } else if (!/^\d{10}$/.test(phone)) {
      setFieldError(phoneInput, document.getElementById("phoneError"), "Enter a valid 10-digit phone number.");
      isValid = false;
    } else {
      setFieldError(phoneInput, document.getElementById("phoneError"), "");
    }

    if (!genderChecked) {
      document.getElementById("genderError").textContent = "Please select a gender.";
      isValid = false;
    } else {
      document.getElementById("genderError").textContent = "";
    }

    if (!city) {
      setFieldError(cityInput, document.getElementById("cityError"), "City is required.");
      isValid = false;
    } else {
      setFieldError(cityInput, document.getElementById("cityError"), "");
    }

    if (!state) {
      setFieldError(stateSelect, document.getElementById("stateError"), "Please select a state.");
      isValid = false;
    } else {
      setFieldError(stateSelect, document.getElementById("stateError"), "");
    }

    if (!isValid) return;

    const apps = getApplications();
    const newId = generateNextId(apps, "APP");
    const newApp = {
      id: newId,
      name,
      phone,
      gender: genderChecked.value,
      city,
      state,
      submissionDate: formatToday(),
      status: "Pending"
    };

    apps.push(newApp);
    saveApplications(apps);

    generatedIdEl.textContent = newId;
    successBox.classList.remove("hidden");
    form.reset();
  });
}

/* ---------- 2. Track Application Page (/track) ---------- */

function initTrackPage() {
  const form = document.getElementById("trackForm");
  const input = document.getElementById("applicationId");
  const errorText = document.getElementById("trackInputError");
  const resultBox = document.getElementById("trackResult");
  const notFoundBox = document.getElementById("trackNotFound");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    resultBox.classList.add("hidden");
    notFoundBox.classList.add("hidden");

    const rawValue = input.value.trim();
    if (!rawValue) {
      setFieldError(input, errorText, "Please enter an Application ID.");
      return;
    }
    setFieldError(input, errorText, "");

    const searchId = normalizeId(rawValue, "APP");
    const apps = getApplications();
    const found = apps.find((app) => app.id.toUpperCase() === searchId);

    if (!found) {
      document.getElementById("trackNotFoundMsg").textContent =
        `No application found with ID "${rawValue}". Please check the ID and try again.`;
      notFoundBox.classList.remove("hidden");
      return;
    }

    document.getElementById("resAppId").textContent = found.id;
    document.getElementById("resAppName").textContent = found.name;
    document.getElementById("resAppDate").textContent = found.submissionDate;

    const statusBadge = document.getElementById("resAppStatus");
    statusBadge.textContent = found.status;
    statusBadge.className = statusBadgeClass(found.status);

    resultBox.classList.remove("hidden");
  });
}

/* ---------- 3. Verify Certificate Page (/verify) ---------- */

function initVerifyPage() {
  const form = document.getElementById("verifyForm");
  const input = document.getElementById("certificateId");
  const errorText = document.getElementById("verifyInputError");
  const resultBox = document.getElementById("verifyResult");
  const notFoundBox = document.getElementById("verifyNotFound");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    resultBox.classList.add("hidden");
    notFoundBox.classList.add("hidden");

    const rawValue = input.value.trim();
    if (!rawValue) {
      setFieldError(input, errorText, "Please enter a Certificate ID.");
      return;
    }
    setFieldError(input, errorText, "");

    const searchId = normalizeId(rawValue, "CERT");
    const certs = getCertificates();
    const found = certs.find((cert) => cert.id.toUpperCase() === searchId);

    if (!found) {
      document.getElementById("verifyNotFoundMsg").textContent =
        `Certificate "${rawValue}" was not found in our records.`;
      notFoundBox.classList.remove("hidden");
      return;
    }

    document.getElementById("resCertId").textContent = found.id;
    document.getElementById("resCertName").textContent = found.name;
    document.getElementById("resCertPhone").textContent = found.phone;
    document.getElementById("resCertDate").textContent = found.issuedOn;

    const statusBadge = document.getElementById("resCertStatus");
    statusBadge.textContent = found.status;
    statusBadge.className = statusBadgeClass(found.status);

    resultBox.classList.remove("hidden");
  });
}

/* ---------- 4. Admin Login Page (/admin/login) ---------- */

function initAdminLoginPage() {
  if (sessionStorage.getItem(STORAGE_KEYS.ADMIN_AUTH) === "true") {
    window.location.href = "../applications/index.html";
    return;
  }

  const form = document.getElementById("loginForm");
  const userInput = document.getElementById("username");
  const passInput = document.getElementById("password");
  const loginErrorBox = document.getElementById("loginErrorBox");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    loginErrorBox.classList.add("hidden");

    const username = userInput.value.trim();
    const password = passInput.value.trim();

    let isValid = true;
    if (!username) {
      setFieldError(userInput, document.getElementById("usernameError"), "Username is required.");
      isValid = false;
    } else {
      setFieldError(userInput, document.getElementById("usernameError"), "");
    }

    if (!password) {
      setFieldError(passInput, document.getElementById("passwordError"), "Password is required.");
      isValid = false;
    } else {
      setFieldError(passInput, document.getElementById("passwordError"), "");
    }

    if (!isValid) return;

    if (username === "admin" && password === "admin") {
      sessionStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, "true");
      window.location.href = "../applications/index.html";
    } else {
      loginErrorBox.classList.remove("hidden");
    }
  });
}

/* ---------- 5. Admin Applications Page (/admin/applications) ---------- */

function initAdminApplicationsPage() {
  if (!requireAdminAuth()) return;
  setupLogoutButton();

  const feedbackBox = document.getElementById("adminFeedback");
  const resetBtn = document.getElementById("resetDataBtn");

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      resetDemoData();
      showAdminMessage(feedbackBox, "Demo data has been reset to defaults.", "alert-info");
      renderApplicationsTable();
    });
  }

  function renderApplicationsTable() {
    const apps = getApplications();
    const tbody = document.getElementById("applicationsTableBody");
    tbody.innerHTML = "";

    // Update summary stats
    document.getElementById("statTotal").textContent = apps.length;
    document.getElementById("statPending").textContent = apps.filter((a) => a.status === "Pending").length;
    document.getElementById("statApproved").textContent = apps.filter((a) => a.status === "Approved").length;
    document.getElementById("statRejected").textContent = apps.filter((a) => a.status === "Rejected").length;

    apps.forEach((app) => {
      const tr = document.createElement("tr");
      const isPending = app.status === "Pending";

      tr.innerHTML = `
        <td class="id-cell">${app.id}</td>
        <td>${app.name}</td>
        <td>${app.phone}</td>
        <td>${app.gender}</td>
        <td>${app.city}</td>
        <td>${app.state}</td>
        <td><span class="${statusBadgeClass(app.status)}">${app.status}</span></td>
        <td>
          <div class="action-group">
            <button class="btn btn-success btn-sm" data-action="issue" data-id="${app.id}" ${isPending ? "" : "disabled"}>
              Issue
            </button>
            <button class="btn btn-danger btn-sm" data-action="reject" data-id="${app.id}" ${isPending ? "" : "disabled"}>
              Reject
            </button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  document.getElementById("applicationsTableBody").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn || btn.disabled) return;

    const action = btn.dataset.action;
    const appId = btn.dataset.id;
    const apps = getApplications();
    const target = apps.find((a) => a.id === appId);
    if (!target) return;

    if (action === "issue") {
      target.status = "Approved";
      saveApplications(apps);

      const certs = getCertificates();
      const newCertId = generateNextId(certs, "CERT");
      certs.push({
        id: newCertId,
        applicationId: target.id,
        name: target.name,
        phone: target.phone,
        city: target.city,
        state: target.state,
        issuedOn: formatToday(),
        status: "Valid"
      });
      saveCertificates(certs);

      showAdminMessage(
        feedbackBox,
        `Application ${target.id} approved and certificate ${newCertId} issued.`,
        "alert-success"
      );
    } else if (action === "reject") {
      target.status = "Rejected";
      saveApplications(apps);

      showAdminMessage(
        feedbackBox,
        `Application ${target.id} has been rejected.`,
        "alert-danger"
      );
    }

    renderApplicationsTable();
  });

  renderApplicationsTable();
}

/* ---------- 6. Admin Certificates Page (/admin/certificates) ---------- */

function initAdminCertificatesPage() {
  if (!requireAdminAuth()) return;
  setupLogoutButton();

  const feedbackBox = document.getElementById("certFeedback");

  function renderCertificatesTable() {
    const certs = getCertificates();
    const tbody = document.getElementById("certificatesTableBody");
    tbody.innerHTML = "";

    document.getElementById("statCertTotal").textContent = certs.length;
    document.getElementById("statCertValid").textContent = certs.filter((c) => c.status === "Valid").length;
    document.getElementById("statCertRevoked").textContent = certs.filter((c) => c.status === "Revoked").length;

    certs.forEach((cert) => {
      const tr = document.createElement("tr");
      const isValid = cert.status === "Valid";

      tr.innerHTML = `
        <td class="id-cell">${cert.id}</td>
        <td>${cert.name}</td>
        <td>${cert.phone}</td>
        <td>${cert.city}</td>
        <td>${cert.state}</td>
        <td>${cert.issuedOn}</td>
        <td><span class="${statusBadgeClass(cert.status)}">${cert.status}</span></td>
        <td>
          <button class="btn btn-danger btn-sm" data-action="revoke" data-id="${cert.id}" ${isValid ? "" : "disabled"}>
            ${isValid ? "Revoke" : "Revoked"}
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  document.getElementById("certificatesTableBody").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action='revoke']");
    if (!btn || btn.disabled) return;

    const certId = btn.dataset.id;
    const certs = getCertificates();
    const target = certs.find((c) => c.id === certId);
    if (!target) return;

    target.status = "Revoked";
    saveCertificates(certs);

    showAdminMessage(
      feedbackBox,
      `Certificate ${target.id} has been revoked.`,
      "alert-danger"
    );
    renderCertificatesTable();
  });

  renderCertificatesTable();
}

function showAdminMessage(el, text, typeClass) {
  if (!el) return;
  el.textContent = text;
  el.className = `alert ${typeClass}`;
  el.style.marginTop = "0";
  el.style.marginBottom = "18px";
}

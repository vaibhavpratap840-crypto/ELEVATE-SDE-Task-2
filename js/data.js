// Dummy data and client-side storage layer for CredVault (Task 2 Frontend)
// In Task 3, these helper functions can be replaced with fetch() API calls.

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry"
];

const DEFAULT_APPLICATIONS = [
  {
    id: "#APP-0001",
    name: "Aarav Sharma",
    phone: "9876543210",
    gender: "Male",
    city: "Lucknow",
    state: "Uttar Pradesh",
    submissionDate: "2026-12-20",
    status: "Approved"
  },
  {
    id: "#APP-0002",
    name: "Priya Verma",
    phone: "9123456780",
    gender: "Female",
    city: "Pune",
    state: "Maharashtra",
    submissionDate: "2026-12-24",
    status: "Pending"
  },
  {
    id: "#APP-0003",
    name: "Rohan Mehta",
    phone: "9988776655",
    gender: "Male",
    city: "Jaipur",
    state: "Rajasthan",
    submissionDate: "2026-12-26",
    status: "Rejected"
  },
  {
    id: "#APP-0004",
    name: "Ananya Nair",
    phone: "9811223344",
    gender: "Female",
    city: "Kochi",
    state: "Kerala",
    submissionDate: "2026-12-28",
    status: "Pending"
  }
];

const DEFAULT_CERTIFICATES = [
  {
    id: "#CERT-0001",
    applicationId: "#APP-0001",
    name: "Aarav Sharma",
    phone: "9876543210",
    city: "Lucknow",
    state: "Uttar Pradesh",
    issuedOn: "2026-12-22",
    status: "Valid"
  },
  {
    id: "#CERT-0002",
    applicationId: "#APP-0000",
    name: "Vikram Singh",
    phone: "9001122334",
    city: "Bengaluru",
    state: "Karnataka",
    issuedOn: "2026-12-15",
    status: "Revoked"
  }
];

const STORAGE_KEYS = {
  APPLICATIONS: "credvault_applications",
  CERTIFICATES: "credvault_certificates",
  ADMIN_AUTH: "credvault_admin_logged_in"
};

function initStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.APPLICATIONS)) {
    localStorage.setItem(
      STORAGE_KEYS.APPLICATIONS,
      JSON.stringify(DEFAULT_APPLICATIONS)
    );
  }
  if (!localStorage.getItem(STORAGE_KEYS.CERTIFICATES)) {
    localStorage.setItem(
      STORAGE_KEYS.CERTIFICATES,
      JSON.stringify(DEFAULT_CERTIFICATES)
    );
  }
}

function getApplications() {
  initStorage();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.APPLICATIONS)) || [];
}

function saveApplications(list) {
  localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(list));
}

function getCertificates() {
  initStorage();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.CERTIFICATES)) || [];
}

function saveCertificates(list) {
  localStorage.setItem(STORAGE_KEYS.CERTIFICATES, JSON.stringify(list));
}

function resetDemoData() {
  localStorage.setItem(
    STORAGE_KEYS.APPLICATIONS,
    JSON.stringify(DEFAULT_APPLICATIONS)
  );
  localStorage.setItem(
    STORAGE_KEYS.CERTIFICATES,
    JSON.stringify(DEFAULT_CERTIFICATES)
  );
}

function formatToday() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function normalizeId(raw, prefix) {
  const cleaned = raw.trim().toUpperCase();
  if (!cleaned) return "";
  if (cleaned.startsWith("#")) return cleaned;
  if (cleaned.startsWith(prefix)) return `#${cleaned}`;
  return cleaned;
}

function generateNextId(list, prefix) {
  let maxNum = 0;
  list.forEach((item) => {
    const match = item.id.match(/(\d+)$/);
    if (match) {
      const num = parseInt(match[1], 10);
      if (num > maxNum) maxNum = num;
    }
  });
  return `#${prefix}-${String(maxNum + 1).padStart(4, "0")}`;
}

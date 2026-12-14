
const enquiryForm = document.querySelector("#enquiryForm");

if (enquiryForm) {
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(enquiryForm);
    const subject = `Website enquiry — ${formData.get("business") || formData.get("name")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Business: ${formData.get("business") || "Not provided"}`,
      `Email: ${formData.get("email")}`,
      `Phone: ${formData.get("phone") || "Not provided"}`,
      `Industry: ${formData.get("industry")}`,
      `Package: ${formData.get("package")}`,
      `Current social media: ${formData.get("social") || "Not provided"}`,
      "",
      "What help is needed:",
      formData.get("message"),
    ].join("\n");

    window.location.href = `mailto:hookdsocialmedia@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

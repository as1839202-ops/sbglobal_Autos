import { t as siteConfig } from "./site-config.js";

var form = document.querySelector(`[data-request-form]`);

form?.addEventListener(`submit`, async (event) => {
  event.preventDefault();

  let confirmation = form.querySelector(`[data-request-confirmation]`),
    submitButton = form.querySelector(`button[type="submit"]`),
    formData = new FormData(form),
    submitted = false;

  try {
    if (submitButton) submitButton.disabled = true;
    submitted = (await fetch(`/`, {
      method: `POST`,
      headers: {
        "Content-Type": `application/x-www-form-urlencoded`
      },
      body: new URLSearchParams(formData).toString()
    })).ok;
  } catch {
    submitted = false;
  }

  if (!submitted) {
    let fullName = formData.get(`fullName`),
      body = `Name: ${fullName}\nPhone: ${formData.get(`phone`)}\n\nBudget: ${formData.get(`budget`)}\nPreferred Year: ${formData.get(`year`)}\nBrand: ${formData.get(`brand`)}\nModel: ${formData.get(`model`)}\nColor: ${formData.get(`color`)}\n\nDesired Features:\n${formData.get(`features`)}`,
      mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(`Vehicle Request from ` + fullName)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  }

  if (submitButton) submitButton.disabled = false;
  confirmation?.classList.remove(`hidden`);
  form.reset();
});

import { t as siteConfig } from "./site-config.js";

var form = document.querySelector(`[data-contact-form]`);

form?.addEventListener(`submit`, async (event) => {
  event.preventDefault();

  let confirmation = form.querySelector(`[data-contact-confirmation]`),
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
    let name = formData.get(`name`),
      body = `Name: ${name}\nPhone: ${formData.get(`phone`)}\nEmail: ${formData.get(`email`)}\n\nMessage:\n${formData.get(`message`)}`,
      mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(`Website Enquiry from ` + name)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  }

  if (submitButton) submitButton.disabled = false;
  confirmation?.classList.remove(`hidden`);
  form.reset();
});

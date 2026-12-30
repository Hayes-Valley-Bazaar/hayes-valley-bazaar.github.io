// Paste your two Formspree form addresses between the quotes.
// They look like https://formspree.io/f/abcdwxyz
const FORM_ADDRESSES = {
  updates: "",
  sell: "",
};

const THANKS = {
  updates: "You’re on the list. See you March 20!",
  sell: "Thanks for signing up to sell. We got your details.",
};

for (const form of document.querySelectorAll("form[data-form]")) {
  const kind = form.dataset.form;
  const address = FORM_ADDRESSES[kind];
  const status = form.querySelector(".status");
  const button = form.querySelector("button");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!address) {
      status.textContent = "This form isn’t open yet, so nothing was sent. Follow us on Instagram or Partiful for now.";
      return;
    }
    button.disabled = true;
    status.textContent = "Sending…";
    try {
      const response = await fetch(address, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(response.status);
      form.reset();
      form.classList.add("done");
      status.textContent = THANKS[kind];
    } catch {
      status.textContent = "That didn’t send. Please check your connection and try again.";
    } finally {
      button.disabled = false;
    }
  });
}

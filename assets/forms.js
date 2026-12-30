// The web app address of the Google Sheet script that saves sign-ups.
// It looks like https://script.google.com/macros/s/…/exec
const SHEET_ADDRESS = "https://script.google.com/macros/s/AKfycbzIc_4VwLchm8-a0US8LCE5jN6l0xA11OwBFOOrc6WlpQXwMAczCrUdzyS9YqwZe5Yvkg/exec";

const THANKS = {
  updates: "You’re on the list. See you March 20!",
  sell: "Thanks for signing up to sell. We got your details.",
};

for (const form of document.querySelectorAll("form[data-form]")) {
  const kind = form.dataset.form;
  const status = form.querySelector(".status");
  const button = form.querySelector("button");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!SHEET_ADDRESS) {
      status.textContent = "This form isn’t open yet, so nothing was sent. Follow us on Instagram or Partiful for now.";
      return;
    }
    button.disabled = true;
    status.textContent = "Sending…";
    try {
      const answers = new URLSearchParams(new FormData(form));
      answers.set("form", kind);
      const response = await fetch(SHEET_ADDRESS, { method: "POST", body: answers });
      const result = await response.json();
      if (!result.ok) throw new Error("not saved");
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

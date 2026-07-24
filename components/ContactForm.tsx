"use client";

import { FormEvent, useState } from "react";

type FormStatus = "idle" | "submitting" | "success" | "error";

const successMessage = "Vielen Dank für Ihre Anfrage. Wir haben Ihre Angaben erhalten und melden uns so schnell wie möglich persönlich bei Ihnen.";
const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim();

function getErrorMessage(status: number, response: unknown) {
  if (status === 429) return "Zu viele Anfragen in kurzer Zeit. Bitte warten Sie einen Moment und versuchen Sie es erneut.";
  if (typeof response === "object" && response && "errors" in response && Array.isArray(response.errors)) {
    const messages = response.errors
      .map((error) => typeof error === "object" && error && "message" in error ? String(error.message) : "")
      .filter(Boolean);
    if (messages.length) return `Bitte prüfen Sie Ihre Angaben: ${messages.join(" ")}`;
  }
  return "Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder kontaktieren Sie uns telefonisch.";
}

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [notice, setNotice] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const photo = form.get("photo");
    if (photo instanceof File && photo.size > 10 * 1024 * 1024) {
      setStatus("error");
      setNotice("Das Foto ist grösser als 10 MB. Bitte wählen Sie eine kleinere Datei.");
      return;
    }
    if (!endpoint || !/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint)) {
      setStatus("error");
      setNotice("Das Anfrageformular ist momentan nicht verfügbar. Bitte kontaktieren Sie uns telefonisch oder per E-Mail.");
      return;
    }

    form.set("_subject", `Neue Anfrage: ${String(form.get("service") || "Dienstleistung")} – ${String(form.get("name") || "Website")}`);
    setStatus("submitting");
    setNotice("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: form,
        headers: { Accept: "application/json" },
      });
      const result: unknown = await response.json().catch(() => null);
      if (!response.ok) throw { status: response.status, response: result };
      formElement.reset();
      setStatus("success");
      setNotice(successMessage);
    } catch (error) {
      const failure = error as { status?: number; response?: unknown };
      setStatus("error");
      setNotice(getErrorMessage(failure.status ?? 0, failure.response));
    }
  }

  return <form className="contact-form" onSubmit={handleSubmit} encType="multipart/form-data" noValidate={false}>
    <input className="form-honeypot" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />

    <div className="form-row">
      <label><span>Name *</span><input name="name" type="text" autoComplete="name" minLength={2} required /></label>
      <label><span>Firma <small>optional</small></span><input name="company" type="text" autoComplete="organization" /></label>
    </div>
    <div className="form-row">
      <label><span>Telefonnummer *</span><input name="phone" type="tel" autoComplete="tel" inputMode="tel" required /></label>
      <label><span>E-Mail *</span><input name="email" type="email" autoComplete="email" inputMode="email" required /></label>
    </div>
    <label><span>PLZ und Ort *</span><input name="postal_city" type="text" autoComplete="postal-code" placeholder="z. B. 3000 Bern" required /></label>
    <div className="form-row">
      <label><span>Gewünschte Dienstleistung *</span><select name="service" defaultValue="" required><option value="" disabled>Bitte auswählen</option><option>Hauswartung</option><option>Unterhaltsreinigung</option><option>Büroreinigung</option><option>Praxisreinigung</option><option>Umzugs- und Endreinigung</option><option>Bau- und Umbaureinigung</option><option>Fenster- und Glasreinigung</option><option>Treppenhausreinigung</option><option>Grund- und Spezialreinigung</option><option>Umgebungspflege</option><option>Winterdienst</option><option>Tiefgaragenreinigung</option><option>Andere Dienstleistung</option></select></label>
      <label><span>Objektart *</span><select name="property_type" defaultValue="" required><option value="" disabled>Bitte auswählen</option><option>Wohnung</option><option>Einfamilienhaus</option><option>Mehrfamilienhaus</option><option>Büro</option><option>Praxis</option><option>Gewerbeobjekt</option><option>Verwaltung / öffentliche Liegenschaft</option><option>Baustelle</option><option>Andere Objektart</option></select></label>
    </div>
    <div className="form-row">
      <label><span>Gewünschter Termin *</span><input name="preferred_date" type="date" required /></label>
      <label><span>Ungefähre Fläche <small>optional</small></span><input name="approximate_area" type="number" min="1" inputMode="numeric" placeholder="m²" /></label>
    </div>
    <label><span>Nachricht *</span><textarea name="message" rows={7} minLength={10} required /></label>
    <label className="file-field"><span>Foto-Upload <small>optional · JPG, PNG, HEIC oder WebP · max. 10 MB</small></span><input name="photo" type="file" accept="image/*,.heic,.heif" /></label>
    <label><span>Bevorzugte Kontaktart *</span><select name="preferred_contact" defaultValue="" required><option value="" disabled>Bitte auswählen</option><option>Telefon</option><option>E-Mail</option><option>WhatsApp</option></select></label>
    <label className="consent-field"><input name="privacy_consent" type="checkbox" value="Ja" required /><span>Ich habe die <a href="/datenschutz">Datenschutzerklärung</a> gelesen und stimme der Bearbeitung meiner Angaben zur Kontaktaufnahme zu.</span></label>
    <button className="button button-dark" type="submit" disabled={status === "submitting"}>{status === "submitting" ? "Anfrage wird gesendet …" : "Unverbindliche Anfrage senden"}</button>
    {notice && <p className={`form-notice ${status === "success" ? "success" : "error"}`} role={status === "error" ? "alert" : "status"}>{notice}</p>}
  </form>;
}

import { useState, type FormEvent } from "react";
import emailjs from "emailjs-com";
import { Icon } from "@/components/ui/icon";
export function ContactComponent() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    const form = event.currentTarget;
    setLoading(true);
    setStatus(null);
    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAIL_JS_SERVICE_ID ?? "",
        process.env.NEXT_PUBLIC_EMAIL_JS_TEMPLATE_ID ?? "",
        form,
        process.env.NEXT_PUBLIC_EMAIL_JS_USER_ID ?? "",
      );
      form.reset();
      setStatus({
        type: "success",
        message: "Thank you. Your message has been sent.",
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "Your message could not be sent. Please try again or email me directly.",
      });
    } finally {
      setLoading(false);
    }
  }
  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      aria-label="Send a message"
    >
      <div className="form-name-row">
        <label htmlFor="firstname">
          First name
          <input
            id="firstname"
            name="first_name"
            autoComplete="given-name"
            placeholder="First name"
            required
          />
        </label>
        <label htmlFor="lastname">
          Last name
          <input
            id="lastname"
            name="last_name"
            autoComplete="family-name"
            placeholder="Last name"
            required
          />
        </label>
      </div>
      <label htmlFor="email">
        Email address
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
        />
      </label>
      <label htmlFor="description">
        Your message
        <textarea
          id="description"
          name="message"
          rows={4}
          placeholder="Tell me about the opportunity or project..."
          required
        />
      </label>
      {status && (
        <p
          className={"form-status " + status.type}
          role={status.type === "error" ? "alert" : "status"}
        >
          {status.message}
        </p>
      )}
      <button
        className="button button-primary"
        type="submit"
        disabled={loading}
      >
        {loading ? "Sending..." : "Send Message"}
        <Icon name="arrow" />
      </button>
    </form>
  );
}

import { useEffect, useRef, useState } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
const HCAPTCHA_SITE_KEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";
const TOAST_DURATION = 4500;

export default function Contact() {
  const captchaRef = useRef(null);
  const [captchaToken, setCaptchaToken] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  useEffect(() => {
    if (!status.message || status.type === "pending") return;

    const timeoutId = window.setTimeout(() => {
      setStatus({ type: "", message: "" });
    }, TOAST_DURATION);

    return () => window.clearTimeout(timeoutId);
  }, [status]);

  const onSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;

    if (!ACCESS_KEY) {
      setStatus({
        type: "error",
        message: "Falta configurar la clave de Web3Forms.",
      });
      return;
    }

    if (!captchaToken) {
      setStatus({
        type: "error",
        message: "Completa la verificación CAPTCHA.",
      });
      return;
    }

    setIsSending(true);
    setStatus({ type: "pending", message: "Enviando..." });

    const formData = new FormData(form);
    formData.set("access_key", ACCESS_KEY);
    formData.set("h-captcha-response", captchaToken);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "No se pudo enviar el mensaje.");
      }

      form.reset();
      setStatus({
        type: "success",
        message: "Mensaje enviado exitosamente.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Ocurrió un error al enviar el mensaje.",
      });
    } finally {
      setIsSending(false);
      setCaptchaToken("");
      captchaRef.current?.resetCaptcha();
    }
  };

  const toastStyles = {
    success:
      "border-green-200 bg-green-50 text-green-800 dark:border-green-800 dark:bg-green-950/40 dark:text-green-300",
    error:
      "border-red-200 bg-red-50 text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300",
    pending:
      "border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
  };

  const canSubmit = Boolean(captchaToken && !isSending);

  return (
    <div id="contact" className="w-full px-[12%] py-10 scroll-mt-20">
      <h4 className="text-center mb-2 text-lg font-courier text-lightAccent dark:text-primary">
        ¿Hablamos?
      </h4>

      <h2 className="text-center text-5xl font-semibold tracking-tight">
        Contáctame
      </h2>

      <p className="text-center max-w-2xl mx-auto mt-5 mb-12 text-zinc-600 dark:text-zinc-300">
        ¿Tienes un proyecto en mente o necesitas ayuda con tu código? Rellena el
        formulario y hablemos. Siempre estoy abierto a nuevos desafíos y
        oportunidades.
      </p>

      <form onSubmit={onSubmit} className="max-w-2xl mx-auto">
        <input
          type="hidden"
          name="subject"
          value="Eliana Jade - New form Submission"
        />

        <div className="grid grid-cols-auto gap-6 mt-10 mb-8">
          <input
            type="text"
            placeholder="Ingresa tu nombre"
            className="flex-1 px-3 py-2 text-zinc-900 placeholder:text-zinc-500 focus:ring-2 focus:ring-sky-400 outline-none border border-fieldBorder rounded-xl bg-white dark:text-zinc-50 dark:bg-zinc-800/50 dark:border-fieldBorder"
            required
            name="name"
          />

          <input
            type="email"
            placeholder="Ingresa tu correo"
            className="flex-1 px-3 py-2 text-zinc-900 placeholder:text-zinc-500 focus:ring-2 focus:ring-sky-400 outline-none border border-fieldBorder rounded-xl bg-white dark:text-zinc-50 dark:bg-zinc-800/50 dark:border-fieldBorder"
            required
            name="email"
          />
        </div>

        <textarea
          rows="6"
          placeholder="Escribe tu mensaje"
          className="w-full px-4 py-2 text-zinc-900 placeholder:text-zinc-500 focus:ring-2 focus:ring-sky-400 outline-none border border-fieldBorder rounded-xl bg-white mb-6 dark:text-zinc-50 dark:bg-zinc-800/50 dark:border-fieldBorder"
          required
          name="message"
        />

        <div className="mb-6">
          <HCaptcha
            ref={captchaRef}
            sitekey={HCAPTCHA_SITE_KEY}
            reCaptchaCompat={false}
            onVerify={(token) => {
              setCaptchaToken(token);
              setStatus({ type: "", message: "" });
            }}
            onExpire={() => setCaptchaToken("")}
            onError={() => {
              setCaptchaToken("");
              setStatus({
                type: "error",
                message: "No se pudo verificar el CAPTCHA. Inténtalo de nuevo.",
              });
            }}
          />
        </div>

        <p
          id="captcha-hint"
          className="mb-4 text-center text-sm text-zinc-600 dark:text-zinc-300"
        >
          {captchaToken
            ? "Verificación completada."
            : "Resuelve el CAPTCHA para habilitar el envío."}
        </p>

        <button
          type="submit"
          disabled={!canSubmit}
          aria-describedby="captcha-hint"
          className="py-2 px-8 w-max flex items-center justify-between gap-2 bg-primary text-zinc-900 border border-zinc-900/15 rounded-full mx-auto hover:bg-buttonHover transition-colors font-courier uppercase disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-primary dark:border-zinc-50/10"
        >
          {isSending ? "Enviando..." : "Enviar mensaje"}
          <img src="./assets/right-arrow-white.png" alt="" className="w-4" />
        </button>
      </form>

      {status.message && (
        <div
          role={status.type === "error" ? "alert" : "status"}
          aria-live={status.type === "error" ? "assertive" : "polite"}
          className={`fixed inset-x-4 top-4 z-[100] mx-auto flex max-w-sm items-start justify-between gap-4 rounded-xl border p-4 shadow-soft sm:inset-x-auto sm:right-4 sm:mx-0 ${
            toastStyles[status.type] || toastStyles.pending
          }`}
        >
          <p className="text-sm">{status.message}</p>

          <button
            type="button"
            onClick={() => setStatus({ type: "", message: "" })}
            aria-label="Cerrar notificación"
            className="shrink-0 text-lg leading-none"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
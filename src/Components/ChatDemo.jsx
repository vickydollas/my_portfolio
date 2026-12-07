import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion as Motion } from "framer-motion";

// The n8n chat widget is loaded from the CDN only when a visitor opens a demo,
// so it adds nothing to the portfolio's main bundle. The version is pinned so an
// n8n release can't change the demo without us knowing.
const N8N_CHAT_CDN = "https://cdn.jsdelivr.net/npm/@n8n/chat@2.4.3/dist";

// Match the widget to the portfolio's colours and font.
const chatTheme = {
  "--chat--font-family": '"Outfit", sans-serif',
  "--chat--color--primary": "#f97316",
  "--chat--color--primary-shade-50": "#ea580c",
  "--chat--color--primary--shade-100": "#c2410c",
  "--chat--color--secondary": "#f97316",
  "--chat--color-secondary-shade-50": "#ea580c",
  "--chat--header--background": "#09090b",
  "--chat--header--color": "#fafafa",
  "--chat--message--user--background": "#f97316",
  "--chat--message--user--color": "#09090b",
  "--chat--border-radius": "0.75rem",
};

function loadChatStyles() {
  if (document.getElementById("n8n-chat-styles")) return;
  const link = document.createElement("link");
  link.id = "n8n-chat-styles";
  link.rel = "stylesheet";
  link.href = `${N8N_CHAT_CDN}/style.css`;
  document.head.appendChild(link);
}

function ChatWindow({ demo, onClose }) {
  const targetRef = useRef(null);
  const [status, setStatus] = useState("loading");

  // Mount the widget into the modal, and unmount it when the modal closes.
  useEffect(() => {
    let app;
    let cancelled = false;
    loadChatStyles();
    import(/* @vite-ignore */ `${N8N_CHAT_CDN}/chat.bundle.es.js`)
      .then(({ createChat }) => {
        if (cancelled || !targetRef.current) return;
        app = createChat({
          webhookUrl: demo.webhookUrl,
          target: targetRef.current,
          mode: "fullscreen",
          showWelcomeScreen: false,
          loadPreviousSession: false,
          enableStreaming: false,
          initialMessages: demo.initialMessages,
          metadata: { source: "portfolio" },
          i18n: {
            en: {
              title: demo.title,
              subtitle: demo.subtitle,
              footer: "",
              getStarted: "New conversation",
              inputPlaceholder: demo.placeholder ?? "Type your question…",
              closeButtonTooltip: "Close",
            },
          },
        });
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
      app?.unmount();
    };
  }, [demo]);

  // Close on Escape and stop the page behind from scrolling.
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <Motion.div
      className='fixed inset-0 z-110 flex items-end sm:items-center justify-center bg-bg/70 backdrop-blur-sm p-0 sm:p-6'
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Motion.div
        role='dialog'
        aria-modal='true'
        aria-label={`${demo.title} live demo`}
        className='relative w-full sm:max-w-md h-[85vh] sm:h-[640px] bg-textColor rounded-t-2xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col'
        style={chatTheme}
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        <button
          onClick={onClose}
          aria-label='Close live demo'
          className='absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-surface text-textColor flex items-center justify-center hover:bg-primary hover:text-bg transition-colors'
        >
          &times;
        </button>

        {status === "loading" && (
          <p className='absolute inset-0 flex items-center justify-center text-sm text-textColor-muted'>
            Loading assistant…
          </p>
        )}
        {status === "error" && (
          <div className='absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center text-bg'>
            <p className='text-sm'>The live demo couldn&apos;t load right now.</p>
            <a
              href={demo.fallbackUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='text-sm font-semibold text-primary underline underline-offset-4'
            >
              Open the assistant in a new tab
            </a>
          </div>
        )}

        <div ref={targetRef} className='flex-1 min-h-0' />
      </Motion.div>
    </Motion.div>
  );
}

function TryItLive({ demo }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className='flex items-center gap-2 bg-primary text-bg text-sm font-semibold px-4 py-1.5 rounded-full hover:bg-primary-dark transition-colors'
      >
        <span className='relative flex w-2 h-2'>
          <span className='absolute inline-flex w-full h-full rounded-full bg-bg opacity-60 animate-ping' />
          <span className='relative inline-flex w-2 h-2 rounded-full bg-bg' />
        </span>
        Try it live
      </button>

      {createPortal(
        <AnimatePresence>
          {open && <ChatWindow demo={demo} onClose={() => setOpen(false)} />}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}

export default TryItLive;

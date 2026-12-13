"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SubmitEvent,
  type ReactNode,
  type SetStateAction,
} from "react";
import { ResponsivePhoto } from "@/components/responsive-photo";
import { casePhotos, navigationSections, type LandingContent } from "./content";
import {
  formatEstimate,
  initialEstimateSelection,
  type EstimateSelection,
} from "./estimate";
import styles from "./landing.module.css";

type Overlay =
  { type: "menu" } | { type: "enquiry" } | { type: "case"; index: number };

type LandingInteraction = {
  openOverlay: (overlay: Overlay, trigger: HTMLButtonElement) => void;
  selection: EstimateSelection;
  setSelection: Dispatch<SetStateAction<EstimateSelection>>;
};

const LandingInteractionContext = createContext<LandingInteraction | null>(
  null,
);

export function useLandingInteraction() {
  const interaction = useContext(LandingInteractionContext);
  if (!interaction) throw new Error("Landing interaction provider is missing");
  return interaction;
}

export function LandingOverlays({
  children,
  content,
}: {
  children: ReactNode;
  content: LandingContent;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const overlayTrigger = useRef<HTMLButtonElement>(null);
  const [overlay, setOverlay] = useState<Overlay | null>(null);
  const [selection, setSelection] = useState(initialEstimateSelection);

  useEffect(() => {
    const element = dialog.current;
    if (!overlay || !element || element.open) return;
    element.showModal();
    element
      .querySelector<HTMLElement>("[data-initial-focus]")
      ?.focus({ preventScroll: true });
    element.scrollTop = 0;
  }, [overlay]);

  function openOverlay(nextOverlay: Overlay, trigger: HTMLButtonElement) {
    overlayTrigger.current = trigger;
    setOverlay(nextOverlay);
  }

  function closeOverlay() {
    dialog.current?.close();
    overlayTrigger.current?.focus({ preventScroll: true });
    overlayTrigger.current = null;
    setOverlay(null);
  }

  return (
    <LandingInteractionContext.Provider
      value={{ openOverlay, selection, setSelection }}
    >
      {children}
      <dialog
        className={styles.overlay}
        data-overlay={overlay?.type}
        ref={dialog}
        aria-labelledby={overlay ? "overlay-title" : undefined}
        onCancel={(event) => {
          event.preventDefault();
          closeOverlay();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeOverlay();
        }}
      >
        {overlay?.type === "menu" && (
          <div className={styles.overlayContent}>
            <OverlayHeader
              label="LUMPY"
              closeLabel={content.request.close}
              close={closeOverlay}
            />
            <nav
              className={styles.menuLinks}
              aria-label={content.navigation.label}
            >
              {navigationSections.map((section, index) => (
                <a
                  key={section}
                  className={styles.secondaryButton}
                  href={`#${section}`}
                  onClick={() => {
                    overlayTrigger.current = null;
                    closeOverlay();
                  }}
                >
                  {content.navigation.links[index]}
                </a>
              ))}
            </nav>
            <p className={styles.technical}>{content.navigation.estimate}</p>
          </div>
        )}
        {overlay?.type === "case" && (
          <CaseOverlay
            content={content}
            index={overlay.index}
            close={closeOverlay}
          />
        )}
        {overlay?.type === "enquiry" && (
          <EnquiryOverlay
            content={content}
            price={formatEstimate(selection, content.language).price}
            close={closeOverlay}
          />
        )}
      </dialog>
      <IntroSequence content={content} />
    </LandingInteractionContext.Provider>
  );
}

function OverlayHeader({
  label,
  closeLabel,
  close,
  containsTitle = false,
  focusStart = false,
}: {
  label: string;
  closeLabel: string;
  close?: () => void;
  containsTitle?: boolean;
  focusStart?: boolean;
}) {
  return (
    <div className={styles.overlayHeader}>
      <p
        className={styles.eyebrow}
        id={containsTitle ? undefined : "overlay-title"}
        tabIndex={focusStart ? -1 : undefined}
        data-initial-focus={focusStart ? "" : undefined}
      >
        {label}
      </p>
      {close && (
        <button type="button" className={styles.quietButton} onClick={close}>
          {closeLabel}
        </button>
      )}
    </div>
  );
}

function CaseOverlay({
  content,
  index,
  close,
}: {
  content: LandingContent;
  index: number;
  close: () => void;
}) {
  const entry = content.cases.entries[index];
  return (
    <div className={styles.overlayContent}>
      <OverlayHeader
        label={content.cases.detailsLabel}
        closeLabel={content.request.close}
        containsTitle
        focusStart
      />
      <ResponsivePhoto
        name={casePhotos[index]}
        description={entry.imageDescription}
        sizes="(max-width: 520px) 90vw, 460px"
        className={styles.overlayPhoto}
      />
      <h2 className={styles.heading} id="overlay-title">
        {entry.title}
      </h2>
      <p className={styles.technical}>{entry.specifications}</p>
      <p className={styles.muted}>{entry.details}</p>
      <button className={styles.quietButton} onClick={close} type="button">
        {content.request.close}
      </button>
    </div>
  );
}

function EnquiryOverlay({
  content,
  price,
  close,
}: {
  content: LandingContent;
  price: string;
  close: () => void;
}) {
  const { request } = content;
  const [submitted, setSubmitted] = useState(false);
  const [demoFilled, setDemoFilled] = useState(false);
  const [error, setError] = useState<"name" | "contact" | null>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const contactInput = useRef<HTMLInputElement>(null);
  const confirmationHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (submitted) confirmationHeading.current?.focus();
  }, [submitted]);

  function submitEnquiry(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = nameInput.current;
    const contact = contactInput.current;
    if (!name || !contact) return;

    if (!name.value.trim()) {
      setError("name");
      name.focus();
      return;
    }

    const contactValue = contact.value.trim();
    const isTelegramUsername = /^@[a-z\d_]{5,32}$/i.test(contactValue);
    const phoneDigits = contactValue.replace(/[^\d]/g, "");
    const isPhoneNumber =
      /^\+?[\d\s().-]+$/.test(contactValue) && /^\d{7,15}$/.test(phoneDigits);
    if (!isTelegramUsername && !isPhoneNumber) {
      setError("contact");
      contact.focus();
      return;
    }

    event.currentTarget.reset();
    setSubmitted(true);
  }

  function fillDemoDetails() {
    if (!nameInput.current || !contactInput.current) return;
    nameInput.current.value = content.language === "en" ? "Alex" : "Алекс";
    contactInput.current.value = "@lumpy_demo";
    nameInput.current.focus();
    setError(null);
    setDemoFilled(true);
  }

  return (
    <div className={styles.overlayContent}>
      <OverlayHeader
        label={request.label}
        closeLabel={request.close}
        close={submitted ? undefined : close}
        containsTitle
      />
      {submitted ? (
        <>
          <h2
            className={styles.heading}
            id="overlay-title"
            ref={confirmationHeading}
            tabIndex={-1}
          >
            {request.confirmation}
          </h2>
          <p className={styles.muted}>{request.confirmationDescription}</p>
          <button type="button" className={styles.quietButton} onClick={close}>
            {request.close}
          </button>
        </>
      ) : (
        <>
          <h2 className={styles.heading} id="overlay-title">
            {request.title}
          </h2>
          <p className={styles.muted}>{request.description}</p>
          <p className={styles.eyebrow}>{price}</p>
          <form
            method="dialog"
            className={styles.enquiryForm}
            onSubmit={submitEnquiry}
            noValidate
          >
            <label>
              <span>{request.name}</span>
              <input
                ref={nameInput}
                autoComplete="off"
                type="text"
                placeholder={request.namePlaceholder}
                maxLength={100}
                required
                aria-invalid={error === "name" || undefined}
                aria-describedby={
                  error === "name" ? "enquiry-error" : undefined
                }
                onInput={() => {
                  if (error === "name") setError(null);
                }}
              />
            </label>
            <label>
              <span>{request.contact}</span>
              <input
                ref={contactInput}
                autoComplete="off"
                type="text"
                placeholder={request.contactPlaceholder}
                maxLength={64}
                required
                aria-invalid={error === "contact" || undefined}
                aria-describedby={
                  error === "contact" ? "enquiry-error" : undefined
                }
                onInput={() => {
                  if (error === "contact") setError(null);
                }}
              />
            </label>
            {error && (
              <p id="enquiry-error" className={styles.eyebrow} role="alert">
                {error === "name" ? request.nameError : request.contactError}
              </p>
            )}
            {!demoFilled && (
              <button
                type="button"
                className={styles.quietButton}
                onClick={fillDemoDetails}
              >
                {request.demo}
              </button>
            )}
            <button type="submit" className={styles.primaryButton}>
              {request.submit}
            </button>
            <p className={styles.technical}>{request.notice}</p>
          </form>
        </>
      )}
    </div>
  );
}

function IntroSequence({ content }: { content: LandingContent }) {
  const intro = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = intro.current;
    if (
      !dialog ||
      !new URLSearchParams(location.search).has("intro") ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    dialog.showModal();
    const duration = window.setTimeout(() => {
      dialog.close();
    }, 740);
    return () => {
      clearTimeout(duration);
      dialog.close();
    };
  }, []);

  return (
    <dialog
      className={styles.intro}
      ref={intro}
      aria-label={content.navigation.intro}
    >
      <p>LUMPY</p>
      <div className={styles.introTemperature} aria-hidden="true">
        <span>2400 K</span>
        <span>4000 K</span>
      </div>
      <button
        type="button"
        className={styles.quietButton}
        onClick={() => intro.current?.close()}
      >
        {content.navigation.skipIntro}
      </button>
    </dialog>
  );
}

export function OverlayButton({
  children,
  overlay,
  className,
  label,
}: {
  children: ReactNode;
  overlay: Overlay;
  className?: string;
  label?: string;
}) {
  const { openOverlay } = useLandingInteraction();
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      aria-label={label}
      onClick={(event) => {
        openOverlay(overlay, event.currentTarget);
      }}
    >
      {children}
    </button>
  );
}

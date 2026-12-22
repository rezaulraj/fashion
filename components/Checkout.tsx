"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { allProducts, formatPrice, HOUSE, type Product } from "@/lib/catalog";
import { useShop } from "./Shop";

const noop = () => () => {};
const orderNumber = () => `VN${Math.floor(100000 + Math.random() * 900000)}`;

const STEPS = ["Delivery details", "Delivery method", "Gift options", "Payment"] as const;

const METHODS = [
  { id: "standard", label: "Standard delivery", note: "2–3 working days", price: 0 },
  { id: "express", label: "Express delivery", note: "Next working day, order before 2pm", price: 15 },
  { id: "store", label: "Collect in store", note: "Ready in 2 hours, London New Bond Street", price: 0 },
] as const;

const COUNTRIES = ["United Kingdom", "France", "Germany", "Italy", "Spain", "Ireland", "United States"];

type Details = { email: string; first: string; last: string; address: string; city: string; postcode: string; country: string; phone: string };
type Line = { product: Product; quantity: number };

/** Four steps that open one after another, beside a summary of the bag. Nothing is charged or sent anywhere. */
export function Checkout() {
  const { bag, changeQuantity, emptyBag } = useShop();
  const [step, setStep] = useState(0);
  const [details, setDetails] = useState<Details>({
    email: "", first: "", last: "", address: "", city: "", postcode: "", country: COUNTRIES[0], phone: "",
  });
  const [method, setMethod] = useState<(typeof METHODS)[number]["id"]>("standard");
  const [gift, setGift] = useState({ wrap: true, message: "" });
  const [order, setOrder] = useState<{ number: string; lines: Line[]; total: number } | null>(null);

  const lines: Line[] = allProducts.filter((p) => bag[p.id]).map((product) => ({ product, quantity: bag[product.id] }));
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
  const delivery = METHODS.find((m) => m.id === method)!;
  const total = subtotal + delivery.price;

  // The bag lives in the browser, so wait for it rather than flash an empty bag first.
  const ready = useSyncExternalStore(noop, () => true, () => false);
  if (!ready) return <div className="checkout min-h-[70svh]" />;
  if (order) return <Confirmation order={order} email={details.email} method={delivery.label} />;

  if (!lines.length) {
    return (
      <div className="checkout-empty">
        <h1 className="text-3xl">Your shopping bag is empty</h1>
        <p className="mt-3 text-muted">Discover the collections and add a piece to begin.</p>
        <Link href="/category/bags" className="pill pill-solid mt-8">Discover the selection</Link>
      </div>
    );
  }

  const next = (e: FormEvent) => {
    e.preventDefault();
    setStep((s) => s + 1);
    requestAnimationFrame(() => document.getElementById(`step-${step + 1}`)?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const place = (e: FormEvent) => {
    e.preventDefault();
    setOrder({ number: orderNumber(), lines, total });
    emptyBag();
    scrollTo({ top: 0, behavior: "smooth" });
  };

  const set = (key: keyof Details) => (e: { target: { value: string } }) => setDetails({ ...details, [key]: e.target.value });

  const summaries = [
    `${details.first} ${details.last}, ${details.address}, ${details.city} ${details.postcode}, ${details.country}`,
    `${delivery.label}, ${delivery.price ? formatPrice(delivery.price) : "complimentary"}`,
    gift.wrap ? `Gift wrapped${gift.message ? `, with a message` : ""}` : "No gift wrapping",
  ];

  return (
    <div className="checkout">
      <div className="checkout-head">
        <h1 className="text-[1.75rem] sm:text-3xl">Checkout</h1>
        <p className="flex items-center gap-2 text-[0.85rem] text-muted"><LockIcon /> Secure checkout</p>
      </div>
      <ol className="checkout-progress" aria-label="Progress">
        {STEPS.map((s, i) => (
          <li key={s} data-state={i < step ? "done" : i === step ? "current" : "todo"} aria-current={i === step ? "step" : undefined}>
            <span>{s}</span>
          </li>
        ))}
      </ol>

      <div className="checkout-grid">
        <div>
          <Step index={0} step={step} summary={summaries[0]} onEdit={setStep}>
            <form onSubmit={next} className="grid gap-x-4 sm:grid-cols-2">
              <Field label="Email" type="email" autoComplete="email" value={details.email} onChange={set("email")} wide />
              <Field label="First name" autoComplete="given-name" value={details.first} onChange={set("first")} />
              <Field label="Last name" autoComplete="family-name" value={details.last} onChange={set("last")} />
              <Field label="Address" autoComplete="street-address" value={details.address} onChange={set("address")} wide />
              <Field label="Town or city" autoComplete="address-level2" value={details.city} onChange={set("city")} />
              <Field label="Postcode" autoComplete="postal-code" value={details.postcode} onChange={set("postcode")} />
              <label className="field">
                <select value={details.country} onChange={set("country")} autoComplete="country-name">
                  {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
                </select>
                <span>Country</span>
              </label>
              <Field label="Phone" type="tel" autoComplete="tel" value={details.phone} onChange={set("phone")} pattern="[0-9 \+\(\)\-]{7,}" />
              <Continue />
            </form>
          </Step>

          <Step index={1} step={step} summary={summaries[1]} onEdit={setStep}>
            <form onSubmit={next}>
              <fieldset className="grid gap-3">
                <legend className="sr-only">Delivery method</legend>
                {METHODS.map((m) => (
                  <label key={m.id} className="choice">
                    <input type="radio" name="method" checked={method === m.id} onChange={() => setMethod(m.id)} />
                    <span className="flex-1">
                      {m.label}
                      <span className="block text-[0.85rem] text-muted">{m.note}</span>
                    </span>
                    <span className="tabular-nums">{m.price ? formatPrice(m.price) : "Complimentary"}</span>
                  </label>
                ))}
              </fieldset>
              <Continue />
            </form>
          </Step>

          <Step index={2} step={step} summary={summaries[2]} onEdit={setStep}>
            <form onSubmit={next}>
              <label className="choice">
                <input type="checkbox" checked={gift.wrap} onChange={(e) => setGift({ ...gift, wrap: e.target.checked })} />
                <span className="flex-1">
                  Holiday gift wrapping
                  <span className="block text-[0.85rem] text-muted">Our signature box, tied with a ribbon. Complimentary.</span>
                </span>
                <Image src="/images/original/gift-wrapping.webp" alt="" width={84} height={54} className="h-[54px] w-[84px] object-contain" />
              </label>
              <label className="field mt-4">
                <textarea
                  rows={3}
                  maxLength={200}
                  placeholder=" "
                  value={gift.message}
                  onChange={(e) => setGift({ ...gift, message: e.target.value })}
                />
                <span>Gift message (optional)</span>
              </label>
              <p className="-mt-2 text-right text-[0.8rem] text-muted tabular-nums">{gift.message.length}/200</p>
              <Continue />
            </form>
          </Step>

          <Step index={3} step={step} onEdit={setStep}>
            <form onSubmit={place} className="grid gap-x-4 sm:grid-cols-2">
              <p className="mb-5 rounded-md bg-cream px-4 py-3 text-[0.85rem] text-muted sm:col-span-2">
                This is a portfolio demonstration: no payment is taken and no details leave this page.
              </p>
              <Field label="Name on card" autoComplete="off" wide />
              <Field
                label="Card number"
                inputMode="numeric"
                autoComplete="off"
                pattern="[0-9 ]{15,23}"
                wide
                format={(v) => v.replace(/\D/g, "").slice(0, 19).replace(/(\d{4})(?=\d)/g, "$1 ")}
              />
              <Field label="Expiry (MM/YY)" inputMode="numeric" autoComplete="off" pattern="(0[1-9]|1[0-2])/[0-9]{2}" format={(v) => v.replace(/\D/g, "").slice(0, 4).replace(/^(\d{2})(\d)/, "$1/$2")} />
              <Field label="Security code" inputMode="numeric" autoComplete="off" pattern="[0-9]{3,4}" format={(v) => v.replace(/\D/g, "").slice(0, 4)} />
              <button type="submit" className="pill pill-solid mt-4 w-full justify-center sm:col-span-2">
                Place order · {formatPrice(total)}
              </button>
              <p className="mt-3 text-center text-[0.8rem] text-muted sm:col-span-2">
                By placing your order you agree to the {HOUSE} terms of sale.
              </p>
            </form>
          </Step>
        </div>

        <aside className="checkout-summary" aria-label="Order summary">
          <h2 className="text-lg">Your order</h2>
          <ul className="mt-4">
            {lines.map(({ product: p, quantity }) => (
              <li key={p.id} className="summary-line">
                <Link href={`/product/${p.id}`} className="relative h-[100px] w-[80px] shrink-0 overflow-hidden bg-[#ebeae8]">
                  <Image src={p.images[0]} alt={p.alt} fill sizes="80px" className="object-cover" />
                </Link>
                <div className="flex flex-1 flex-col text-[0.9rem]">
                  <Link href={`/product/${p.id}`} className="hover:underline">{p.name}</Link>
                  <span className="text-muted capitalize">{p.colour}</span>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="-ml-3 flex items-center">
                      <button type="button" className="icon-button" onClick={() => changeQuantity(p.id, -1)} aria-label={`Remove one ${p.name}`}>−</button>
                      <span className="w-5 text-center tabular-nums">{quantity}</span>
                      <button type="button" className="icon-button" onClick={() => changeQuantity(p.id, 1)} aria-label={`Add one ${p.name}`}>+</button>
                    </div>
                    <span className="tabular-nums">{formatPrice(p.price * quantity)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <dl className="summary-totals" aria-live="polite">
            <div><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            <div><dt>{delivery.label}</dt><dd>{delivery.price ? formatPrice(delivery.price) : "Complimentary"}</dd></div>
            {gift.wrap && <div><dt>Gift wrapping</dt><dd>Complimentary</dd></div>}
            <div className="text-lg text-ink"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
          </dl>
          <ul className="mt-6 space-y-2 text-[0.85rem] text-muted">
            <li>Complimentary returns within 30 days</li>
            <li>Every order arrives in our signature packaging</li>
          </ul>
        </aside>
      </div>
    </div>
  );
}

/** One step: open while current, a one-line summary once done, closed until reached. */
function Step({ index, step, summary, onEdit, children }: { index: number; step: number; summary?: string; onEdit: (i: number) => void; children: ReactNode }) {
  const state = index < step ? "done" : index === step ? "open" : "todo";
  return (
    <section id={`step-${index}`} className="step" data-state={state} aria-labelledby={`step-${index}-title`}>
      <div className="flex items-center gap-4">
        <span className="step-number" aria-hidden="true">{state === "done" ? <CheckIcon /> : index + 1}</span>
        <h2 id={`step-${index}-title`} className="flex-1 text-lg">{STEPS[index]}</h2>
        {state === "done" && (
          <button type="button" className="text-link text-[0.9rem]" onClick={() => onEdit(index)} aria-label={`Edit ${STEPS[index].toLowerCase()}`}>
            Edit
          </button>
        )}
      </div>
      {state === "done" && summary && <p className="step-summary">{summary}</p>}
      <div className="step-body" inert={state !== "open"}>
        <div>
          <div className="pt-6">{children}</div>
        </div>
      </div>
    </section>
  );
}

type FieldProps = {
  label: string;
  type?: string;
  value?: string;
  onChange?: (e: { target: { value: string } }) => void;
  autoComplete?: string;
  inputMode?: "numeric" | "text";
  pattern?: string;
  wide?: boolean;
  format?: (v: string) => string;
};

/** A text box whose label rests inside it and floats up once there is text. */
function Field({ label, type = "text", value, onChange, wide, format, ...rest }: FieldProps) {
  const [own, setOwn] = useState("");
  const controlled = onChange !== undefined;
  return (
    <label className={`field ${wide ? "sm:col-span-2" : ""}`}>
      <input
        type={type}
        required
        placeholder=" "
        value={controlled ? value : own}
        onChange={(e) => {
          const v = format ? format(e.target.value) : e.target.value;
          if (controlled) onChange({ target: { value: v } });
          else setOwn(v);
        }}
        {...rest}
      />
      <span>{label}</span>
    </label>
  );
}

const Continue = () => (
  <button type="submit" className="pill pill-solid mt-4 w-full justify-center sm:col-span-2 sm:w-auto sm:justify-self-start">
    Continue
  </button>
);

function Confirmation({ order, email, method }: { order: { number: string; lines: Line[]; total: number }; email: string; method: string }) {
  return (
    <div className="confirmation">
      <svg viewBox="0 0 52 52" className="confirm-mark" aria-hidden="true">
        <circle cx="26" cy="26" r="24" />
        <path d="m15 27 7 7 15-16" />
      </svg>
      <p className="eyebrow mt-8 text-muted">Order {order.number}</p>
      <h1 className="mt-3 text-3xl sm:text-4xl">Thank you for your order</h1>
      <p className="mx-auto mt-4 max-w-[30rem] text-muted">
        A confirmation is on its way to {email}. Your pieces will be prepared in our signature packaging for {method.toLowerCase()}.
      </p>
      <ul className="mx-auto mt-10 flex max-w-[40rem] flex-wrap justify-center gap-4">
        {order.lines.map(({ product: p, quantity }) => (
          <li key={p.id} className="w-[8.5rem] text-[0.85rem]">
            <span className="relative block aspect-4/5 overflow-hidden bg-[#ebeae8]">
              <Image src={p.images[0]} alt={p.alt} fill sizes="136px" className="object-cover" />
            </span>
            <span className="mt-2 block">{p.name}</span>
            <span className="text-muted">Qty {quantity}</span>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-lg tabular-nums">Order total {formatPrice(order.total)}</p>
      <Link href="/" className="pill pill-solid mt-8">Continue shopping</Link>
    </div>
  );
}

const LockIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <rect x="5" y="10.5" width="14" height="10" rx="1.5" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

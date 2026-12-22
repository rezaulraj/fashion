"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { allProducts, BRAND, formatPrice, navigation, type Product } from "@/lib/catalog";
import { Drawer } from "./Drawer";
import { AccountIcon, BagIcon, HeartIcon, MenuIcon, SearchIcon } from "./icons";
import { useShop } from "./Shop";

function Row({ product, children, onOpen }: { product: Product; children?: ReactNode; onOpen?: () => void }) {
  return (
    <li className="flex gap-4 border-b border-line py-4">
      <Image src={product.images[0]} alt={product.alt} width={88} height={110} className="h-[110px] w-[88px] object-cover" />
      <div className="flex flex-1 flex-col">
        <Link href={`/product/${product.id}`} onClick={onOpen} className="self-start hover:underline">{product.name}</Link>
        <span className="text-muted capitalize">{product.colour}</span>
        <span className="text-muted">{formatPrice(product.price)}</span>
        <div className="mt-auto">{children}</div>
      </div>
    </li>
  );
}

export function Header() {
  const { bag, wishes, panel, open, changeQuantity, toggleWish } = useShop();
  const [query, setQuery] = useState("");
  const pathname = usePathname();
  const close = () => open(null);

  const count = Object.values(bag).reduce((a, b) => a + b, 0);
  const bagged = allProducts.filter((p) => bag[p.id]);
  const total = bagged.reduce((sum, p) => sum + p.price * bag[p.id], 0);
  const wished = allProducts.filter((p) => wishes.includes(p.id));
  const q = query.trim().toLowerCase();
  const results = allProducts.filter((p) => `${p.name} ${p.type} ${p.alt}`.toLowerCase().includes(q));

  const addButton = (p: Product) => (
    <button type="button" className="text-link" onClick={() => changeQuantity(p.id, 1)}>
      {bag[p.id] ? `In bag (${bag[p.id]}), add another` : "Add to bag"}
    </button>
  );

  return (
    <>
      <header className="site-header" data-home={pathname === "/"}>
        <div className="flex flex-1 items-center sm:gap-4">
          <button type="button" className="nav-button" onClick={() => open("menu")} aria-label="Menu">
            <MenuIcon />
            <span className="hidden sm:inline">Menu</span>
          </button>
          <button type="button" className="nav-button" onClick={() => open("search")} aria-label="Search">
            <SearchIcon />
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>

        <Link href="/" className="wordmark" aria-label={`${BRAND} home`}>
          {[...BRAND].map((letter, i) => (
            <span key={i} aria-hidden="true" style={{ animationDelay: `${150 + i * 90}ms` }}>
              {letter}
            </span>
          ))}
        </Link>

        <div className="header-actions flex flex-1 items-center justify-end">
          <a href="#contact" className="nav-button mr-2 max-md:hidden">Contact us</a>
          <button type="button" className="nav-button" onClick={() => open("wishlist")} aria-label={`Wishlist, ${wishes.length} saved`}>
            <HeartIcon filled={wishes.length > 0} />
          </button>
          <button type="button" className="nav-button" onClick={() => open("account")} aria-label="Account">
            <AccountIcon />
          </button>
          <button type="button" className="nav-button relative" onClick={() => open("bag")} aria-label={`Shopping bag, ${count} items`}>
            <BagIcon />
            {count > 0 && <span key={count} className="bag-count">{count}</span>}
          </button>
        </div>
      </header>

      <Drawer title="Menu" side="left" open={panel === "menu"} onClose={close}>
        <nav className="mt-6 flex flex-col">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={close} className="menu-link">
              {item.label}
            </Link>
          ))}
        </nav>
        <a href="#contact" onClick={close} className="text-link mt-auto self-start">Contact us</a>
      </Drawer>

      <Drawer title="Search" side="left" open={panel === "search"} onClose={close}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try “leather” or “perfume”"
          aria-label="Search products"
          className="mt-2 w-full shrink-0 border-b border-ink bg-transparent py-3 text-lg outline-none placeholder:text-muted"
        />
        {results.length === 0 ? (
          <p className="mt-6 text-muted">Nothing matches “{query}”. Try a colour or a type of bag.</p>
        ) : (
          <ul className="mt-2 flex-1 overflow-y-auto">
            {results.map((p) => <Row key={p.id} product={p} onOpen={close}>{addButton(p)}</Row>)}
          </ul>
        )}
      </Drawer>

      <Drawer title="Wishlist" open={panel === "wishlist"} onClose={close}>
        {wished.length === 0 ? (
          <p className="mt-6 text-muted">Tap the heart on any piece to save it here.</p>
        ) : (
          <ul className="flex-1 overflow-y-auto">
            {wished.map((p) => (
              <Row key={p.id} product={p} onOpen={close}>
                <div className="flex flex-wrap gap-x-5">
                  {addButton(p)}
                  <button type="button" className="text-link" onClick={() => toggleWish(p.id)}>Remove</button>
                </div>
              </Row>
            ))}
          </ul>
        )}
      </Drawer>

      <Drawer title="Account" open={panel === "account"} onClose={close}>
        <p className="mt-6 text-muted">Your saved pieces and shopping bag, in one place.</p>
        <div className="mt-6 flex flex-col">
          <button type="button" className="account-link" onClick={() => open("wishlist")}>
            <span>Wishlist</span>
            <span className="text-muted tabular-nums">{wishes.length}</span>
          </button>
          <button type="button" className="account-link" onClick={() => open("bag")}>
            <span>Shopping bag</span>
            <span className="text-muted tabular-nums">{count}</span>
          </button>
        </div>
        <a href="#contact" onClick={close} className="text-link mt-auto self-start">Contact us</a>
      </Drawer>

      <Drawer title="Shopping bag" open={panel === "bag"} onClose={close}>
        {bagged.length === 0 ? (
          <div className="mt-6">
            <p className="text-muted">Your bag is empty.</p>
            <Link href="/category/bags" onClick={close} className="pill mt-6">Discover the selection</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto">
              {bagged.map((p) => (
                <Row key={p.id} product={p} onOpen={close}>
                  <div className="-ml-3 flex items-center">
                    <button type="button" className="icon-button" onClick={() => changeQuantity(p.id, -1)} aria-label={`Remove one ${p.name}, ${p.colour}`}>−</button>
                    <span className="w-6 text-center tabular-nums">{bag[p.id]}</span>
                    <button type="button" className="icon-button" onClick={() => changeQuantity(p.id, 1)} aria-label={`Add one ${p.name}, ${p.colour}`}>+</button>
                  </div>
                </Row>
              ))}
            </ul>
            <p className="flex justify-between pt-6 text-lg" aria-live="polite">
              <span>Total</span>
              <span className="tabular-nums">{formatPrice(total)}</span>
            </p>
            <p className="mt-1 text-[0.85rem] text-muted">Complimentary delivery and returns</p>
            <Link href="/checkout" onClick={close} className="pill pill-solid mt-5 justify-center">Proceed to checkout</Link>
          </>
        )}
      </Drawer>
    </>
  );
}

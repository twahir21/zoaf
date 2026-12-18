"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";

const links = [
  { label: "About", href: "/about" },
  { label: "WSS", href: "/wss" },
  { label: "IslandPlas", href: "/islandplas" },
  { label: "Plan", href: "/plan" },
  { label: "Leadership", href: "/team" },
  { label: "Contact", href: "/#contact" },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const light = !solid && !open;
  const pathname = usePathname();

  // New page: close the menu, show the bar, and re-read the header height.
  const [shownPath, setShownPath] = useState(pathname);
  if (shownPath !== pathname) {
    setShownPath(pathname);
    setOpen(false);
    setHidden(false);
    setSolid(false);
  }

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    const header = document.querySelector<HTMLElement>("[data-dark-header], #top");
    setSolid(y > (header ? header.offsetHeight - 80 : 40));
    setHidden(!open && y > 320 && y > prev);
  });

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className={`transition-[background-color,border-color,backdrop-filter] duration-500 border-b ${
          solid || open
            ? "bg-paper/85 backdrop-blur-lg border-line"
            : "bg-transparent border-transparent"
        }`}
      >
        <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="ZOAFO home">
            <span className="rounded-full bg-white p-0.5">
              <Image src="/logo.png" alt="" width={44} height={40} className="h-9 w-auto" priority />
            </span>
            <span className={`font-display text-xl font-semibold tracking-tight transition-colors ${light ? "text-white" : "text-ocean-deep"}`}>
              ZOAFO
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {links.map(({ label, href }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative px-3 py-2 text-[15px] transition-colors ${
                    light
                      ? active ? "text-white" : "text-white/85 hover:text-white"
                      : active ? "text-ink" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {label}
                  <span
                    className={`absolute inset-x-3 bottom-1 h-px origin-left bg-leaf transition-transform duration-500 ease-out-expo group-hover:scale-x-100 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
            <Link
              href="/#contact"
              className={`ml-4 rounded-full px-5 py-2.5 text-[15px] font-medium transition-colors ${light ? "bg-white text-ocean-deep hover:bg-sky-soft" : "bg-ocean text-white hover:bg-ocean-deep"}`}
            >
              Join us
            </Link>
          </div>

          <button
            type="button"
            className="relative flex h-11 w-11 items-center justify-center rounded-full md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <motion.span
              className={`absolute h-px w-5 transition-colors ${light ? "bg-white" : "bg-ink"}`}
              animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
            />
            <motion.span
              className={`absolute h-px w-5 transition-colors ${light ? "bg-white" : "bg-ink"}`}
              animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
            />
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              className="overflow-hidden md:hidden"
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <ul className="flex flex-col px-5 pb-8 pt-2">
                {links.map(({ label, href }, i) => (
                  <motion.li
                    key={href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * i + 0.1 }}
                  >
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      aria-current={pathname === href ? "page" : undefined}
                      className={`flex items-center justify-between border-b border-line py-4 font-display text-3xl ${
                        pathname === href ? "text-ocean" : "text-ink"
                      }`}
                    >
                      {label}
                      {pathname === href && <span className="h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

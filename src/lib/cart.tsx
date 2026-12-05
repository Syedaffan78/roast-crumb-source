import React, { createContext, useContext, useMemo, useState } from "react";

export type PageRoute =
  | "home"
  | "menu"
  | "roastery"
  | "bakery"
  | "about"
  | "events"
  | "contact";

export interface PageChapterMeta {
  id: PageRoute;
  chapter: string;
  label: string;
  nextTitle: string;
  nextSubtitle: string;
  nextCta: string;
}

export const PAGE_FLOW: PageChapterMeta[] = [
  {
    id: "home",
    chapter: "01",
    label: "Home",
    nextTitle: "Pour into the Full Menu.",
    nextSubtitle:
      "Follow the espresso stream from our front counter into signature drinks, morning pastries, and slow lunches.",
    nextCta: "Pour into Menu  ↗",
  },
  {
    id: "menu",
    chapter: "02",
    label: "Menu",
    nextTitle: "Step inside the Roastery.",
    nextSubtitle:
      "Trace every cup back to our small-batch drum roaster, single-origin harvests, and interactive pour-over lab.",
    nextCta: "Pour into Roastery  ↗",
  },
  {
    id: "roastery",
    chapter: "03",
    label: "Roastery",
    nextTitle: "Warm from the Bakehouse.",
    nextSubtitle:
      "Pair freshly rested beans with 27-layer cultured-butter croissants and naturally leavened country loaves.",
    nextCta: "Pour into Bakehouse  ↗",
  },
  {
    id: "bakery",
    chapter: "04",
    label: "Bakehouse",
    nextTitle: "Meet the People Behind It.",
    nextSubtitle:
      "Discover how a simple neighbourhood table grew into Roast & Crumb’s daily ritual.",
    nextCta: "Pour into Our Story  ↗",
  },
  {
    id: "about",
    chapter: "05",
    label: "About",
    nextTitle: "Pull Up a Chair at Gatherings.",
    nextSubtitle:
      "Join Friday public cuppings, Sunday vinyl pour-overs, and hands-on barista workshops.",
    nextCta: "Pour into Gatherings  ↗",
  },
  {
    id: "events",
    chapter: "06",
    label: "Gatherings",
    nextTitle: "Come Say Hello in Person.",
    nextSubtitle:
      "24 Baker Lane is warm, sunlit, and pouring from 7am. Find directions, hours, or send us a note.",
    nextCta: "Pour into Visit & Contact  ↗",
  },
  {
    id: "contact",
    chapter: "07",
    label: "Contact",
    nextTitle: "Back to the First Sip.",
    nextSubtitle:
      "Pour a fresh cup and return to the front door of Roast & Crumb.",
    nextCta: "Pour into Home  ↗",
  },
];

export function getNextPageMeta(current: PageRoute): {
  currentMeta: PageChapterMeta;
  nextMeta: PageChapterMeta;
} {
  const idx = PAGE_FLOW.findIndex((p) => p.id === current);
  const safeIdx = idx === -1 ? 0 : idx;
  const nextIdx = (safeIdx + 1) % PAGE_FLOW.length;
  return {
    currentMeta: PAGE_FLOW[safeIdx],
    nextMeta: PAGE_FLOW[nextIdx],
  };
}

export interface CartItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  quantity: number;
  image?: string;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  totalCount: number;
  subtotal: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "quantity">) => void;
  updateQty: (id: string, delta: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const addItem = (incoming: Omit<CartItem, "quantity">) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === incoming.id);
      if (existing) {
        return prev.map((i) =>
          i.id === incoming.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...incoming, quantity: 1 }];
    });
    setIsOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const clearCart = () => setItems([]);

  const totalCount = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      isOpen,
      totalCount,
      subtotal,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem,
      updateQty,
      clearCart,
    }),
    [items, isOpen, totalCount, subtotal]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}

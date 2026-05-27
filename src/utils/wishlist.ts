export type WishlistItem = {
  id: string;
  name: string;
  price: number;
  image?: string;
};

const WISHLIST_KEY = "wishlist";

/* GET ALL */
export const getWishlist = (): WishlistItem[] => {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(WISHLIST_KEY);

    if (!stored) return [];

    return JSON.parse(stored);
  } catch (error) {
    console.error("Wishlist Parse Error:", error);

    return [];
  }
};

/* CHECK */
export const isInWishlist = (id: string) => {
  return getWishlist().some((item) => item.id === id);
};

/* TOGGLE */
export const toggleWishlist = (product: WishlistItem) => {
  const wishlist = getWishlist();

  const exists = wishlist.some(
    (item) => item.id === product.id
  );

  let updatedWishlist: WishlistItem[];

  if (exists) {
    updatedWishlist = wishlist.filter(
      (item) => item.id !== product.id
    );
  } else {
    updatedWishlist = [...wishlist, product];
  }

  localStorage.setItem(
    WISHLIST_KEY,
    JSON.stringify(updatedWishlist)
  );

  // 🔥 Notify navbar + wishlist page
  window.dispatchEvent(
    new Event("wishlistUpdated")
  );

  return !exists;
};

/* REMOVE */
export const removeFromWishlist = (id: string) => {
  const wishlist = getWishlist();

  const updatedWishlist = wishlist.filter(
    (item) => item.id !== id
  );

  localStorage.setItem(
    WISHLIST_KEY,
    JSON.stringify(updatedWishlist)
  );

  window.dispatchEvent(
    new Event("wishlistUpdated")
  );
};
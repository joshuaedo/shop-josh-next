import { toast } from '@/hooks/use-toast';
import { Authorization, baseURL, shopId } from '@/config';
import { CartItem } from '../hooks/use-product-cart';

const checkout = async (items: CartItem[], subtotal: number) => {
  try {
    toast({ title: 'Checking out...' });
    // Without the ?checkout-… part, or the next checkout can't tell that it worked
    const shopUrl = encodeURIComponent(location.origin + location.pathname);
    const res = await fetch(
      `${baseURL}/checkout?shopId=${shopId}&shopUrl=${shopUrl}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(Authorization ? { Authorization } : {}),
        },
        body: JSON.stringify({
          orderedProducts: items.map(({ id, name, price, quantity }) => ({
            id,
            name,
            price,
            quantity,
          })),
          subtotal,
        }),
      }
    );
    const { url } = await res.json();
    if (!res.ok || !url) throw new Error();
    location.href = url;
  } catch {
    toast({ title: "Checkout didn't work. Please try again." });
  }
};

export { checkout };

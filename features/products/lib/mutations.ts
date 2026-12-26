import { axiosShopInstance } from '@/lib/axios';
import { OrderedProduct } from '../types/extensions';
import { toast } from '@/hooks/use-toast';
import { shopId } from '@/config';

const checkout = async (
  products: OrderedProduct[],
  subtotal: number,
  shopUrl: string
) => {
  if (!products.length) {
    toast({ title: 'Your cart is empty' });
    return;
  }

  try {
    toast({
      title: 'Checking out...',
    });
    const res = await axiosShopInstance.post(
      `/checkout?shopId=${shopId}&shopUrl=${encodeURIComponent(shopUrl)}`,
      { orderedProducts: products, subtotal }
    );
    window.location = res.data.url;
    return res;
  } catch (error) {
    toast({ title: "Checkout didn't work. Please try again." });
  }
};

export { checkout };

import type { Product } from '../data/products';

export interface CartItem extends Product {
  quantity: number;
}

export interface CustomerDetails {
  name: string;
  address: string;
  deliverySlot: string;
}

export const FARM_WHATSAPP_NUMBER = "917479466197";

export function generateWhatsAppOrderLink(
  cartItems: CartItem[],
  totalAmount: number,
  customerDetails: CustomerDetails
): string {
  const { name, address, deliverySlot } = customerDetails;

  let message = "🥛 *Naya Order - Pusar Dairy Farms (pusardairy.in)*\n\n";
  if (name) message += "👤 *Naam:* " + name + "\n";
  if (address) message += "📍 *Pata:* " + address + "\n";
  message += "⏰ *Delivery Time:* " + deliverySlot + "\n\n";
  message += "🛒 *Order Details:*\n";

  cartItems.forEach((item, index) => {
    message +=
      (index + 1) +
      ". " +
      item.name +
      " (" +
      item.unit +
      ") x " +
      item.quantity +
      " = ₹" +
      item.price * item.quantity +
      "\n";
  });

  message += "\n💰 *Total Bill: ₹" + totalAmount + "*\n";
  message += "\nKripya order confirm karein. Dhanyawad! 🙏";

  const baseUrl = "https://whatsapp.com";
  return (
    baseUrl +
    "?phone=" +
    FARM_WHATSAPP_NUMBER +
    "&text=" +
    encodeURIComponent(message)
  );
}

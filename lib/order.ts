export type OrderLine = { name: string; ref: string; pack: string; price: string; url: string };
export type Customer = { name: string; phone: string; email?: string; location?: string; notes?: string };

export function orderMessage(orderRef: string, customer: Customer, lines: OrderLine[], total: string) {
  const items = lines.map((l, i) => `${i + 1}. ${l.name} (${l.ref})\n${l.pack} - ${l.price}\n${l.url}`).join("\n\n");
  const details = [
    `Name: ${customer.name}`, `Phone: ${customer.phone}`,
    customer.email && `Email: ${customer.email}`, customer.location && `Location: ${customer.location}`,
    customer.notes && `Notes: ${customer.notes}`,
  ].filter(Boolean).join("\n");
  return `Hello Dream Crafters Designs, I would like to order these drawings.\nOrder ref: ${orderRef}\n\n${items}\n\nTotal: ${total}\n\n${details}`;
}

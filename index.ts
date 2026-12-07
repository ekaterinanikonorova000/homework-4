type DeliveryMethod = "pickup" | "courier";

interface Order {
  name: string;
  price: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}

interface OrderCalculation {
  subtotal: number;
  deliveryCost: number;
  urgencyFee: number;
  total: number;
}

function calculateOrder(order: Order): OrderCalculation {
  const subtotal = order.price * order.quantity;
  const deliveryCost = order.delivery === "courier" ? 300 : 0;
  const urgencyFee = order.urgent ? 500 : 0;
  const total = subtotal + deliveryCost + urgencyFee;

  return { subtotal, deliveryCost, urgencyFee, total };
}

function validateOrder(order: Order): string | null {
  if (typeof order.name !== "string" || order.name.trim().length === 0) {
    return "название не должно быть пустым";
  }
  if (
    typeof order.price !== "number" ||
    !Number.isFinite(order.price) ||
    order.price < 0
  ) {
    return "цена должна быть неотрицательным конечным числом";
  }
  if (
    typeof order.quantity !== "number" ||
    !Number.isInteger(order.quantity) ||
    order.quantity <= 0
  ) {
    return "количество должно быть целым числом больше 0";
  }
  if (order.delivery !== "pickup" && order.delivery !== "courier") {
    return "способ получения должен быть pickup или courier";
  }
  if (typeof order.urgent !== "boolean") {
    return "срочность должна быть логическим значением";
  }
  return null;
}

function printOrder(order: Order): void {
  const error = validateOrder(order);
  if (error !== null) {
    console.log(`Ошибка заказа «${order.name}»: ${error}`);
    return;
  }

  const calc = calculateOrder(order);
  console.log(`${order.name} | подытог: ${calc.subtotal} | доставка: ${calc.deliveryCost} | срочность: ${calc.urgencyFee} | итого: ${calc.total}`);
}

const stickerSet: Order = {
  name: "Набор стикеров",
  price: 250,
  quantity: 4,
  delivery: "pickup",
  urgent: false,
};

const tshirt: Order = {
  name: "Футболка",
  price: 1200,
  quantity: 2,
  delivery: "courier",
  urgent: true,
};

const badge: Order = {
  name: "Значок",
  price: 150,
  quantity: 0,
  delivery: "pickup",
  urgent: false,
};

const poster: Order = {
  name: "Плакат",
  price: -100,
  quantity: 1,
  delivery: "courier",
  urgent: false,
};

printOrder(stickerSet);
printOrder(tshirt);
printOrder(badge);
printOrder(poster);
import type { DemoOrder } from "../types";

const ORDERS_KEY = "tapbridge_demo_orders";

export const generateReferenceId = () => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `TB-${timestamp}-${random}`;
};

export const getDemoOrders = (): DemoOrder[] => {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveDemoOrder = (order: DemoOrder) => {
  const orders = getDemoOrders();
  const existing = orders.findIndex(
    (o) => o.referenceId === order.referenceId
  );
  if (existing >= 0) orders[existing] = order;
  else orders.unshift(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
};

export const getDemoOrder = (referenceId: string) =>
  getDemoOrders().find(
    (o) => o.referenceId.toLowerCase() === referenceId.trim().toLowerCase()
  );

export const updateDemoOrder = (
  referenceId: string,
  updates: Partial<DemoOrder>
) => {
  const order = getDemoOrder(referenceId);
  if (!order) return undefined;
  const updated = { ...order, ...updates };
  saveDemoOrder(updated);
  return updated;
};
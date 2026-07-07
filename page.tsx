"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

interface Order {
  id: number;
  designType: string;
  budget: number;
  description: string;
  contact: string;
  status: string;
  createdAt: string;
}

const designLabels: Record<string, string> = {
  logo: "🎯 Логотип",
  branding: "🎨 Фирменный стиль",
  web: "💻 Веб-дизайн",
  social: "📱 Соцсети",
  print: "📄 Полиграфия",
  illustration: "✏️ Иллюстрация",
};

const statusColors: Record<string, string> = {
  new: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  in_progress: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  done: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  cancelled: "bg-red-500/20 text-red-300 border-red-500/30",
};

export default function AdminPage() {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/orders?token=2143");
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch {
      // ignore
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (authenticated) {
      fetchOrders();
      const interval = setInterval(fetchOrders, 15000);
      return () => clearInterval(interval);
    }
  }, [authenticated, fetchOrders]);

  const handleLogin = () => {
    if (password === "2143") {
      setAuthenticated(true);
      setPasswordError(false);
    } else {
      setPasswordError(true);
    }
  };

  const handleStatusChange = async (id: number, status: string) => {
    await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: "2143", status }),
    });
    fetchOrders();
    if (selectedOrder?.id === id) {
      setSelectedOrder((prev) => (prev ? { ...prev, status } : null));
    }
  };

  const handleDelete = async (id: number) => {
    await fetch(`/api/orders/${id}?token=2143`, { method: "DELETE" });
    setSelectedOrder(null);
    fetchOrders();
  };

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center overflow-hidden relative">
        {/* Animated background */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-br from-amber-500/20 via-transparent to-transparent blur-[120px] animate-[pulse_6s_ease-in-out_infinite]" />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 w-full max-w-sm mx-4"
        >
          <motion.div
            initial={{ y: -10 }}
            animate={{ y: 0 }}
            className="text-center mb-8"
          >
            <div className="text-5xl mb-4 font-black tracking-tight">
              <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                VERRINGO
              </span>
            </div>
            <p className="text-white/30 text-sm">Админ-панель</p>
          </motion.div>

          <motion.div
            animate={passwordError ? { x: [0, -10, 10, -10, 10, 0] } : {}}
            transition={{ duration: 0.4 }}
            className="space-y-3"
          >
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setPasswordError(false);
              }}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              className={`w-full bg-white/[0.04] border rounded-2xl px-5 py-4 text-white text-center text-lg tracking-widest focus:outline-none transition-all duration-300 ${
                passwordError
                  ? "border-red-500 bg-red-500/5"
                  : "border-white/10 focus:border-amber-500 focus:bg-white/[0.06]"
              }`}
              placeholder="••••"
              autoFocus
            />
            {passwordError && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-400 text-sm text-center"
              >
                Неверный пароль
              </motion.p>
            )}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleLogin}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 font-bold hover:from-amber-400 hover:to-orange-400 transition-all duration-300 shadow-[0_0_40px_rgba(245,158,11,0.3)]"
            >
              Войти
            </motion.button>
          </motion.div>

          <button
            onClick={() => router.push("/")}
            className="mt-6 text-white/20 hover:text-white/40 text-sm block mx-auto transition-colors"
          >
            ← В магазин
          </button>
        </motion.div>
      </main>
    );
  }

  const newCount = orders.filter((o) => o.status === "new").length;

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white overflow-hidden relative">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-bl from-amber-500/15 via-transparent to-transparent blur-[100px]" />
      </div>

      {/* Grid */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="text-xl font-black bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                VERRINGO
              </span>
              <span className="text-white/20">|</span>
              <h1 className="text-xl font-bold">Заявки</h1>
              {newCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-bold"
                >
                  {newCount} новых
                </motion.span>
              )}
            </div>
            <p className="text-white/30 text-sm">
              Все заявки на дизайн
            </p>
          </div>
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={fetchOrders}
              disabled={loading}
              className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition-colors"
            >
              {loading ? "⏳" : "🔄"}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push("/")}
              className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-white/40 hover:text-white hover:bg-white/10 transition-colors"
            >
              ← Выйти
            </motion.button>
          </div>
        </div>

        {/* Orders */}
        {orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">📭</div>
            <p className="text-white/30 text-lg">Пока нет заявок</p>
          </motion.div>
        ) : (
          <div className="grid gap-3">
            <AnimatePresence>
              {orders.map((order, i) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  exit={{ opacity: 0, x: -20 }}
                  whileHover={{ scale: 1.005 }}
                  onClick={() =>
                    setSelectedOrder(
                      selectedOrder?.id === order.id ? null : order
                    )
                  }
                  className={`p-5 rounded-2xl border cursor-pointer transition-all duration-300 ${
                    selectedOrder?.id === order.id
                      ? "border-amber-500 bg-amber-500/8 shadow-[0_0_30px_rgba(245,158,11,0.1)]"
                      : "border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/15"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xl flex-shrink-0">
                        {designLabels[order.designType]?.split(" ")[0] || "🎨"}
                      </span>
                      <div className="min-w-0">
                        <p className="font-semibold truncate">
                          {designLabels[order.designType] || order.designType}
                        </p>
                        <p className="text-sm text-white/40 truncate">
                          {order.contact}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className="font-semibold text-amber-300">
                        {order.budget.toLocaleString()} ₽
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                          statusColors[order.status] || statusColors.new
                        }`}
                      >
                        {order.status === "new"
                          ? "Новый"
                          : order.status === "in_progress"
                          ? "В работе"
                          : order.status === "done"
                          ? "Готово"
                          : order.status === "cancelled"
                          ? "Отмена"
                          : order.status}
                      </span>
                      <span className="text-xs text-white/20">
                        {new Date(order.createdAt).toLocaleDateString("ru-RU")}
                      </span>
                    </div>
                  </div>

                  {/* Expanded */}
                  <AnimatePresence>
                    {selectedOrder?.id === order.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pt-4 border-t border-white/[0.06] space-y-4">
                          <div>
                            <p className="text-xs text-white/30 mb-1 uppercase tracking-wider">
                              Описание
                            </p>
                            <p className="text-white/80 text-sm whitespace-pre-wrap">
                              {order.description}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-white/30 mb-1 uppercase tracking-wider">
                              Контакт
                            </p>
                            <p className="text-white/80 text-sm font-mono">
                              {order.contact}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-white/30 mb-2 uppercase tracking-wider">
                              Статус
                            </p>
                            <div className="flex gap-2 flex-wrap">
                              {["new", "in_progress", "done", "cancelled"].map(
                                (s) => (
                                  <motion.button
                                    key={s}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleStatusChange(order.id, s);
                                    }}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                                      order.status === s
                                        ? (statusColors[s] || statusColors.new) +
                                          " border-current"
                                        : "border-white/10 text-white/30 hover:text-white/60 hover:border-white/30"
                                    }`}
                                  >
                                    {s === "new"
                                      ? "Новый"
                                      : s === "in_progress"
                                      ? "В работе"
                                      : s === "done"
                                      ? "Готово"
                                      : "Отмена"}
                                  </motion.button>
                                )
                              )}
                            </div>
                          </div>
                          <div className="flex gap-2 pt-2">
                            <motion.button
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.97 }}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(order.id);
                              }}
                              className="px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm hover:bg-red-500/20 transition-colors"
                            >
                              Удалить
                            </motion.button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </main>
  );
}

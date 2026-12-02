import { Link } from "react-router-dom";
import { Trash2, ShoppingBag } from "lucide-react";
import { useAtelier } from "../context/AtelierContext.jsx";

export default function CartPage() {
  const { cart, updateCartQty, removeFromCart, placeOrder } = useAtelier();

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <main className="paper-texture min-h-[70vh] flex items-center justify-center px-6 py-20">
        <div className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-12 text-center max-w-md w-full space-y-4">
          <ShoppingBag className="w-12 h-12 text-[#B85E40] mx-auto" />
          <h1 className="font-serif text-3xl text-[#2B2623]">
            Your Material Cart is Empty
          </h1>
          <p className="text-sm text-[#77736F]">
            Explore architectural stone, timber, and construction supplies in
            our Material Atelier.
          </p>
          <Link
            to="/materials"
            className="inline-block px-7 py-3 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition"
          >
            Browse Materials
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="paper-texture min-h-screen py-16 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-serif text-4xl sm:text-5xl text-[#2B2623] mb-10">
          Material Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-5 flex flex-wrap items-center gap-5"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-[160px]">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#B85E40] font-semibold">
                    {item.storeName}
                  </span>
                  <h2 className="font-serif text-xl text-[#2B2623]">
                    {item.name}
                  </h2>
                  <p className="text-xs text-[#77736F]">
                    IDR {new Intl.NumberFormat("id-ID").format(item.price)} /{" "}
                    {item.unit}
                  </p>
                </div>

                <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded-full bg-[#F3F0E7] border border-[#D6C7B0]">
                  <button
                    type="button"
                    onClick={() => updateCartQty(item.id, item.quantity - 1)}
                    className="font-bold px-1 cursor-pointer"
                  >
                    −
                  </button>
                  <span className="text-sm font-semibold">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateCartQty(item.id, item.quantity + 1)}
                    className="font-bold px-1 cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <strong className="text-sm text-[#2B2623] min-w-[110px] text-right">
                  IDR{" "}
                  {new Intl.NumberFormat("id-ID").format(
                    item.price * item.quantity
                  )}
                </strong>

                <button
                  type="button"
                  onClick={() => removeFromCart(item.id)}
                  aria-label="Remove item"
                  className="p-2 text-[#77736F] hover:text-[#B85E40] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <aside className="lg:col-span-4 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 space-y-5">
            <h2 className="font-serif text-2xl text-[#2B2623]">
              Order Summary
            </h2>
            <div className="space-y-3 text-sm text-[#77736F] pb-4 border-b border-[#D6C7B0]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>
                  IDR {new Intl.NumberFormat("id-ID").format(subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Site Delivery</span>
                <span className="text-[#B85E40] font-semibold">Complimentary</span>
              </div>
            </div>
            <div className="flex justify-between text-base font-semibold text-[#2B2623]">
              <span>Total</span>
              <span>IDR {new Intl.NumberFormat("id-ID").format(subtotal)}</span>
            </div>
            <button
              type="button"
              onClick={placeOrder}
              className="w-full py-3.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
            >
              Confirm Material Order
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
}

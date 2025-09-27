import { useCart } from "./useCart" // adjust path
import { useNavigate } from "react-router-dom";

const CartDrawer = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart } = useCart();
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((sum, item) => sum + Number(item.price || 0), 0);

  return (
    <>
      {isOpen && <div className="fixed inset-0 z-40" onClick={onClose}></div>}

      <div
        className={`fixed top-0 right-0 h-full w-96 bg-zinc-200 shadow-lg z-50 transform transition-transform duration-300 
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">SHOPPING CART</h2>
          <button onClick={onClose} className="text-xl cursor-pointer">&times;</button>
        </div>

        <div className="p-4 flex flex-col justify-between h-full">
          {cartItems.length === 0 ? (
            <p className="text-gray-500">Your shopping cart is empty.</p>
          ) : (
            <div className="flex-1 overflow-y-auto space-y-4">
              {cartItems.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <img src={item.image} alt={item.title} className="w-16 h-16 rounded" />
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-gray-600">PKR {item.price}</p>
                  </div>
                  <div className="remove_btn">
                    <button
                      className="text-red-500 cursor-pointer"
                      onClick={() => removeFromCart(index)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Footer */}
          <div className="border-t pt-4">
            <div className="flex justify-between mb-2">
              <span>Subtotal</span>
              <span>{subtotal} PKR</span>
            </div>
            <button
              onClick={() => {
                onClose();
                navigate("/checkOut");
              }}
              disabled={cartItems.length === 0}
              className={`w-full py-2 rounded-md mb-12 ${cartItems.length === 0
                  ? "bg-gray-400 text-white cursor-not-allowed"
                  : "bg-pink-500 hover:bg-pink-600 text-white"
                }`}
            >
              CHECKOUT
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;

import React, { useState } from "react";
import { CreditCard, Smartphone, Banknote, Wallet } from "lucide-react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext"; // 👈 cart ka data lene ke liye

const PaymentPage: React.FC = () => {
  const [method, setMethod] = useState("");
  const { user, token } = useAuth();
  const { cartItems, clearCart } = useCart(); // 👈 cart ke items bhi milenge

  const handlePayment = async () => {
    if (!method) {
      alert("Please select a payment method!");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:8000/api/order/create",
        {
          user_id: user.id,
          address: "Delhi, India", // 👈 yaha frontend se address pass karna hoga
          payment_method: method,
          items: cartItems.map((item) => ({
            product_id: item.product_id,
            quantity: item.quintity,
          })),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("✅ Order placed successfully!");
      clearCart(); // cart empty ho jaye
      console.log("Order response:", res.data);
    } catch (err) {
      console.error("Order error:", err);
      alert("❌ Failed to place order");
    }
  };

  return (
    <div className="flex justify-center text-black items-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Choose Payment Method</h2>

                <div className="space-y-4">
          <label className={`flex items-center p-3 border rounded-xl cursor-pointer hover:bg-gray-50 ${
              method === "UPI" ? "border-blue-500 bg-blue-50" : "border-gray-300"
            }`}>
            <input
              type="radio"
              name="payment"
              value="UPI"
              className="hidden"
              onChange={() => setMethod("UPI")}
            />
            <Smartphone className="mr-3 text-blue-500" />
            <span>UPI (PhonePe, Google Pay, Paytm)</span>
          </label>

          <label className={`flex items-center p-3 border rounded-xl cursor-pointer hover:bg-gray-50 ${
              method === "Card" ? "border-blue-500 bg-blue-50" : "border-gray-300"
            }`}>
            <input
              type="radio"
              name="payment"
              value="Card"
              className="hidden"
              onChange={() => setMethod("Card")}
            />
            <CreditCard className="mr-3 text-green-500" />
            <span>Debit / Credit Card</span>
          </label>

          <label className={`flex items-center p-3 border rounded-xl cursor-pointer hover:bg-gray-50 ${
              method === "NetBanking" ? "border-blue-500 bg-blue-50" : "border-gray-300"
            }`}>
            <input
              type="radio"
              name="payment"
              value="NetBanking"
              className="hidden"
              onChange={() => setMethod("NetBanking")}
            />
            <Banknote className="mr-3 text-purple-500" />
            <span>Net Banking</span>
          </label>

          <label className={`flex items-center p-3 border rounded-xl cursor-pointer hover:bg-gray-50 ${
              method === "Wallet" ? "border-blue-500 bg-blue-50" : "border-gray-300"
            }`}>
            <input
              type="radio"
              name="payment"
              value="Wallet"
              className="hidden"
              onChange={() => setMethod("Wallet")}
            />
            <Wallet className="mr-3 text-orange-500" />
            <span>Wallet (AmazonPay, Paytm Wallet)</span>
          </label>

          <label className={`flex items-center p-3 border rounded-xl cursor-pointer hover:bg-gray-50 ${
              method === "COD" ? "border-blue-500 bg-blue-50" : "border-gray-300"
            }`}>
            <input
              type="radio"
              name="payment"
              value="COD"
              className="hidden"
              onChange={() => setMethod("COD")}
            />
            <Banknote className="mr-3 text-red-500" />
            <span>Cash on Delivery</span>
          </label>
        </div>

        <button
          onClick={handlePayment}
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white rounded-xl p-3 text-lg"
        >
          Confirm order
        </button>
      </div>
    </div>
  );
};

export default PaymentPage;

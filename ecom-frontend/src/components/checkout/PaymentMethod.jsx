import { FormControl, Radio } from "@mui/material";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addPaymentMethod, createUserCart } from "../../store/actions";
import { FaCcStripe } from "react-icons/fa";
import { SiPix } from "react-icons/si"; // Ícone do Pix

const PaymentMethod = () => {
  const dispatch = useDispatch();
  const { paymentMethod } = useSelector((state) => state.payment);
  const { cart, cartId } = useSelector((state) => state.carts);
  const { isLoading, errorMessage } = useSelector((state) => state.errors);

  useEffect(() => {
    if (cart.length > 0 && !cartId && !errorMessage) {
      const sendCartItems = cart.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      }));
      // dispatch(createUserCart(sendCartItems));
    }
  }, [dispatch, cartId]);

  const paymentMethodHandler = (method) => {
    dispatch(addPaymentMethod(method));
  };

  const options = [
    {
      value: "card",
      label: "Cartão",
      icon: <FaCcStripe size={28} className="text-blue-600" />,
      description: "Pague com cartão de crédito de forma rápida e segura.",
    },
    {
      value: "Pix",
      label: "Pix",
      icon: <SiPix size={28} className="text-green-600" />,
      description: "Pague instantaneamente via QR Code ou copia e cola.",
    },
  ];

  return (
    <div className="max-w-2xl mx-auto mt-16 bg-white border border-gray-100 shadow-sm rounded-2xl p-6">
      <h1 className="text-xl font-semibold text-gray-800 mb-6 border-b pb-3">
        Escolha o Método de Pagamento
      </h1>

      <FormControl component="fieldset" className="w-full">
        <div className="grid md:grid-cols-2 gap-5">
          {options.map((option) => {
            const selected = paymentMethod === option.value;
            return (
              <div
                key={option.value}
                onClick={() => paymentMethodHandler(option.value)}
                className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-200 
                  ${
                    selected
                      ? "border-blue-600 bg-blue-50 shadow-sm"
                      : "border-gray-200 hover:border-gray-400 hover:bg-gray-50"
                  }`}
              >
                <Radio
                  checked={selected}
                  onChange={() => paymentMethodHandler(option.value)}
                  color="primary"
                />
                <div className="flex items-start gap-3">
                  {option.icon}
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {option.label}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {option.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </FormControl>
    </div>
  );
};

export default PaymentMethod;

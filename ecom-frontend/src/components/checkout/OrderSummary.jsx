import React from 'react'
import { formatPriceCalculation } from '../../utils/formatPrice'

const OrderSummary = ({ totalPrice, cart, address, paymentMethod}) => {
    
    const newCart = { ...cart };

    newCart.totalPrice = cart?.reduce(
        (acc, cur) => acc + Number(cur?.specialPrice) * Number(cur?.quantity), 0
    );

  return (
    <div className="container mx-auto px-4 mb-8">
     <div className="flex flex-wrap">
      <div className="w-full lg:w-8/12 pr-4">
       <div className="space-y-6">
        <div className="p-6 rounded-lg border border-gray-200 bg-white">
            <h2 className='text-2xl font-semibold mb-4 text-gray-800'>Endereço de Cobrança</h2>
            <div className="space-y-2 text-gray-600">
            <p>
                <strong className="text-gray-700">Nome do edifício: </strong>
                {address?.buildingName}
            </p>
            <p>
                <strong className="text-gray-700">Cidade: </strong>
                {address?.city}
            </p>
            <p>
                <strong className="text-gray-700">Rua: </strong>
                {address?.street}
            </p>
            <p>
                <strong className="text-gray-700">Estado: </strong>
                {address?.state}
            </p>
            <p>
                <strong className="text-gray-700">Código Postal: </strong>
                {address?.pincode}
            </p>
            <p>
                <strong className="text-gray-700">País: </strong>
                {address?.country}
            </p>
            </div>
        </div>
        
        <div className='p-6 rounded-lg border border-gray-200 bg-white'>
            <h2 className='text-2xl font-semibold mb-4 text-gray-800'>
                Método de pagamento
            </h2>
            <p className="text-gray-600">
                <strong className="text-gray-700">Método: </strong>
                {paymentMethod}
            </p>
        </div>

        <div className='p-6 rounded-lg border border-gray-200 bg-white'>
            <h2 className='text-2xl font-semibold mb-4 text-gray-800'>Itens do pedido</h2>
            <div className='space-y-4'>
                {cart?.map((item) => (
                    <div key={item?.productId} className='flex items-center gap-4 p-3 bg-gray-50 rounded-lg'>
                        <img src="https://placehold.co/100x100"
                        alt='Product'
                        className='w-16 h-16 rounded-lg object-cover'></img>
                    <div className='text-gray-600'>
                        <p className="font-medium text-gray-800">{item?.productName}</p>
                        <p className="text-sm">
                            {item?.quantity} x ${item?.specialPrice} = $
                            {formatPriceCalculation(item?.quantity, item?.specialPrice)}
                        </p>
                    </div>
                    </div>
                ))}
            </div>
        </div>
       </div>
      </div>

      <div className="w-full lg:w-4/12 mt-6 lg:mt-0">
          <div className="rounded-lg border border-gray-200 bg-white p-6 space-y-4">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Resumo do pedido</h2>

            <div className="space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Produtos</span>
                <span>${formatPriceCalculation(newCart.totalPrice, 1)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Imposto (0%)</span>
                <span>$0.00</span>
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between font-semibold text-gray-800">
                <span>Subtotal</span>
                <span>${formatPriceCalculation(newCart.totalPrice, 1)}</span>
              </div>
            </div>
        </div>
        </div>
    </div>
    </div>
  )
}

export default OrderSummary
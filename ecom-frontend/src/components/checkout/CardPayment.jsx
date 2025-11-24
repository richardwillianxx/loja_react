import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import discover from "../../assets/checkout/discover-logo.jpg";
import visa from "../../assets/checkout/visa-logo.jpg";
import mastercard from "../../assets/checkout/mastercard-logo.jpg";
import amex from "../../assets/checkout/amex-logo.jpg";
import { clearCart } from "../../store/actions"
import { useNavigate } from "react-router-dom"


const CardPayment = () => {
  const [selectedMethod, setSelectedMethod] = useState("card")
  const [cardNumber, setCardNumber] = useState("")
  const [expirationDate, setExpirationDate] = useState("")
  const [securityCode, setSecurityCode] = useState("")
  const [country, setCountry] = useState("Brazil")
  const [expirationError, setExpirationError] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { cart } = useSelector((state) => state.carts)
  const newCart = { ...cart }
  newCart.totalPrice = cart?.reduce(
    (acc, cur) => acc + Number(cur?.specialPrice) * Number(cur?.quantity), 0
  )

  const handleExpirationChange = (e) => {
    let value = e.target.value.replace(/\D/g, "")
    if (value.length >= 2) value = value.slice(0, 2) + " / " + value.slice(2, 4)
    setExpirationDate(value)

    if (value.length === 7) {
      const [month, year] = value.split(" / ")
      const currentYear = new Date().getFullYear() % 100
      const currentMonth = new Date().getMonth() + 1
      if (Number(year) < currentYear || (Number(year) === currentYear && Number(month) < currentMonth)) {
        setExpirationError("Seu cartão está vencido.")
      } else setExpirationError("")
    }
  }

  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, "")
    value = value.replace(/(.{4})/g, "$1 ").trim()
    setCardNumber(value)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsProcessing(true)
    setPaymentSuccess(false)
    setShowToast(false)
  
    setTimeout(() => {
      setIsProcessing(false)
      setPaymentSuccess(true)
      setShowToast(true)
      
      setTimeout(() => {
        setShowToast(false)
        
        setTimeout(() => {
          dispatch(clearCart())
          navigate("/") 
        }, 1600) 
        
      }, 3000) 
      
    }, 3000) 
    
    
  }

    return (
      <div className="max-w-2xl mx-auto px-4 py-8 flex flex-col items-center relative">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Informações de pagamento
        </h2>

        {/* Toast de sucesso */}
        {showToast && (
          <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 animate-fade-in-down">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <div>
                <p className="font-semibold">Pagamento realizado com sucesso!</p>
                <p className="text-sm opacity-90">Sua transação foi processada com sucesso.</p>
              </div>
            </div>
          </div>
        )}

        {/* Botões centralizados */}
        <div className="flex flex-wrap justify-center gap-6 mb-8">
          {/* Cartão */}
          <button
            onClick={() => setSelectedMethod("card")}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg border-2 transition-all ${
              selectedMethod === "card"
                ? "border-blue-600 bg-blue-50"
                : "border-gray-300 bg-white hover:border-gray-400"
            }`}
          >
            <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
              <rect x="2" y="5" width="20" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M2 10h20" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span className="font-medium">Cartão</span>
          </button>

          {/* Amazon Pay */}
          <button
            onClick={() => setSelectedMethod("amazon")}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg border-2 transition-all ${
              selectedMethod === "amazon"
                ? "border-yellow-500 bg-yellow-50"
                : "border-gray-300 bg-white hover:border-gray-400"
            }`}
          >
            <svg className="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M2 12c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12z" />
            </svg>
            <span className="font-medium">Amazon Pay</span>
          </button>
        </div>

        {/* Pagamento com cartão */}
        {selectedMethod === "card" && (
          <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-md">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Número do cartão
              </label>
              <div className="relative">
                <input
                  required
                  type="text"
                  value={cardNumber}
                  onChange={handleCardNumberChange}
                  placeholder="0000 0000 0000 0000"
                  maxLength="19"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                  <img src={visa} alt="Visa" className="h-6" />
                  <img src={mastercard} alt="Mastercard" className="h-6" />
                  <img src={amex} alt="Amex" className="h-6" />
                  <img src={discover} alt="Discover" className="h-6" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Data de expiração
                </label>
                <input
                  required
                  type="text"
                  value={expirationDate}
                  onChange={handleExpirationChange}
                  placeholder="MM / AA"
                  maxLength="7"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${
                    expirationError ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {expirationError && (
                  <p className="text-red-500 text-sm mt-1">{expirationError}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Código de segurança
                </label>
                <input
                  required
                  type="text"
                  value={securityCode}
                  onChange={(e) => setSecurityCode(e.target.value.replace(/\D/g, "").slice(0, 4))}
                  placeholder="CVC"
                  maxLength="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                País
              </label>
              <select
                required
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
              >
                <option value="Brazil">Brasil</option>
                <option value="United States">Estados Unidos</option>
                <option value="United Kingdom">Reino Unido</option>
                <option value="Canada">Canadá</option>
                <option value="Germany">Alemanha</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full bg-black text-white py-4 rounded-lg font-semibold text-lg hover:bg-gray-800 transition-colors disabled:bg-gray-400 flex items-center justify-center gap-3"
            >
              {isProcessing ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <span>Processando...</span>
                </>
              ) : (
                `Pagar R$ ${newCart.totalPrice?.toFixed(2) || "0.00"}`
              )}
            </button>
          </form>
        )}

        {/* Amazon Pay */}
        {selectedMethod === "amazon" && (
          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Amazon Pay
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Você será redirecionado para o site da Amazon para concluir o pagamento com segurança.
            </p>
            <button
              onClick={handleSubmit}
              disabled={isProcessing}
              className="w-full bg-gradient-to-r from-yellow-400 to-orange-400 text-white py-3 rounded-lg font-semibold hover:from-yellow-500 hover:to-orange-500 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isProcessing ? "Conectando com Amazon..." : `Pagar R$ ${newCart.totalPrice?.toFixed(2) || "0.00"}`}
            </button>
          </div>
        )}
      </div>
    )
}

export default CardPayment

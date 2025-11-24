import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { clearCart } from "../../store/actions"

const PixPayment = () => {
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  const [pixCodeCopied, setPixCodeCopied] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { cart } = useSelector((state) => state.carts)
  const newCart = { ...cart };
  newCart.totalPrice = cart?.reduce(
    (acc, cur) => acc + Number(cur?.specialPrice) * Number(cur?.quantity), 0
  );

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
        }, 1300) 
        
      }, 3000) 
  
    }, 3000) 
  }

  const handleCopyPixCode = () => {
    const pixCode =
      "00020126360014br.gov.bcb.pix0114+55199782217335204000053039865802BR5924Richard Willian Da Silva6009Sao Paulo62290525REC68F8D519B88CC03220994563042CE5"
    navigator.clipboard.writeText(pixCode)
    setPixCodeCopied(true)
    setTimeout(() => setPixCodeCopied(false), 2000)
  }

  const getTruncatedPixCode = () => {
    const pixCode =
      "00020126360014br.gov.bcb.pix0114+55199782217335204000053039865802BR5924Richard Willian Da Silva6009Sao Paulo62290525REC68F8D519B88CC03220994563042CE5"
    return `${pixCode.substring(0, 30)}...${pixCode.substring(pixCode.length - 15)}`
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 flex flex-col items-center relative">
      <h2 className="text-2xl font-semibold mb-6 text-center">Pagamento via Pix</h2>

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
              <p className="font-semibold">Pagamento confirmado!</p>
              <p className="text-sm opacity-90">Seu Pix foi processado com sucesso.</p>
            </div>
          </div>
        </div>
      )}

      {/* Seção de pagamento com Pix */}
      <div className="space-y-4 w-full max-w-md">
        <div className="border-2 border-gray-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <svg
              className="w-6 h-6 text-blue-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
            <div>
              <h3 className="text-base font-bold text-gray-900">Pagar com Pix</h3>
              <p className="text-[10px] text-gray-600">Pagamento instantâneo e seguro</p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-2 mb-3">
            <p className="text-[11px] text-gray-600 mb-2 text-center">
              Escaneie o QR Code abaixo com o app do seu banco
            </p>

            <div className="flex justify-center mb-2">
              <div className="bg-white p-1 rounded-lg border border-gray-200">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-adzPJKe2pqNb3dm5090amLFwyHFVb4.png"
                  alt="QR Code Pix"
                  className="w-64 h-64 object-contain"
                />
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-2 mb-2">
              <p className="text-[10px] text-gray-500 mb-1 font-medium">Código Pix Copia e Cola</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-white px-2 py-1.5 rounded border border-gray-200 overflow-hidden">
                  <code className="text-[10px] text-gray-700 font-mono block truncate">
                    {getTruncatedPixCode()}
                  </code>
                </div>
                <button
                  onClick={handleCopyPixCode}
                  className="px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-[11px] font-medium whitespace-nowrap"
                >
                  {pixCodeCopied ? "✓" : "Copiar"}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-center gap-1 text-[10px] text-gray-500">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Pagamento seguro via Pix</span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-2.5 mb-3">
            <p className="text-[10px] text-gray-600 mb-0.5">Valor a pagar</p>
            <p className="text-xl font-bold text-blue-600">R$ {newCart.totalPrice?.toFixed(2) || "0.00"}</p>
          </div>

          <button
            onClick={handleSubmit}
            disabled={isProcessing}
            className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
          >
            {isProcessing ? (
              <>
                <svg
                  className="animate-spin h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <span>Aguardando pagamento...</span>
              </>
            ) : (
              <span>Já fiz o pagamento</span>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default PixPayment

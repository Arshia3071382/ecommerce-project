import axios from 'axios'
import { useEffect, useState } from 'react'
import { CheckoutHeader } from './CheckoutHeader'
import { OrderSummary } from './OrderSummary'
import { PaymentSummary } from './PaymentSummary'
import './CheckoutPage.css'

export function CheckoutPage({ cart = [] }) {
  const [deliveryOptions, setDeliveryOptions] = useState([])

  useEffect(() => {
    const fetchCheckoutData = async () => {
      const response = await axios.get(
        '/api/delivery-options?expand=estimatedDeliveryTime'
      )
      setDeliveryOptions(response.data)
    }

    fetchCheckoutData()
  }, [])

  return (
    <>
      <title>تسویه‌حساب</title>

      <CheckoutHeader cart={cart} />

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary cart={cart} deliveryOptions={deliveryOptions} />
          <PaymentSummary />
        </div>
      </div>
    </>
  )
}
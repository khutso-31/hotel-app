import { useState } from 'react'

export default function Checkout() {
  const [method, setMethod] = useState('Card')
  const [paid, setPaid] = useState(false)
  const [emailed, setEmailed] = useState(false)

  return (
    <div className="screen">
      <h1>Check Out</h1>
      <p>Guest: James Patel | Room: 112 | 2 Nights</p>
      <div className="form-box" style={{ marginTop: 15 }}>
        <p>
          Room Accommodation: R3,600
          <br />
          Restaurant: R640
          <br />
          Spa: R500
          <br />
          Deposit Paid: -R1,000
        </p>
        <h2>Outstanding Balance: R3,740</h2>
        <label>Payment Method</label>
        <select value={method} onChange={(e) => setMethod(e.target.value)}>
          <option>Card</option>
          <option>Cash</option>
          <option>EFT</option>
        </select>
        <button className="btn" onClick={() => setPaid(true)}>
          Take Payment
        </button>{' '}
        <button className="btn btn-sea" onClick={() => setEmailed(true)}>
          Email Invoice
        </button>
        {paid && (
          <p style={{ color: 'green', fontWeight: 600, marginTop: 10 }}>
            Payment of R3,740 taken via {method}. Guest checked out.
          </p>
        )}
        {emailed && (
          <p style={{ color: '#6F8E99', fontWeight: 600 }}>
            {' '}
            Invoice emailed to james.patel@email.com
          </p>
        )}
      </div>
    </div>
  )
}

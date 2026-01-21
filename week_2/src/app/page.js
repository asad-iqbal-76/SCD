import React from 'react';

function Page() {
  return (
    <div style={{ width: '600px', border: '1px solid black', padding: '10px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
      
      {/* Name */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <label style={{ width: '150px', border: '1px solid black', padding: '5px' }} htmlFor="name">Name</label>
        <input style={{ flex: 1, padding: '5px' }} type="text" id="name" placeholder="Enter Name:" />
      </div>

      {/* Email */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <label style={{ width: '150px', border: '1px solid black', padding: '5px' }} htmlFor="email">Email</label>
        <input style={{ flex: 1, padding: '5px' }} type="email" id="email" placeholder="Enter Email:" />
      </div>

      {/* Mobile Number */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <label style={{ width: '150px', border: '1px solid black', padding: '5px' }} htmlFor="mobile">Mobile Number</label>
        <input style={{ flex: 1, padding: '5px' }} type="tel" id="mobile" placeholder="Enter Mobile Number:" />
      </div>

      {/* Arrival Date */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <label style={{ width: '150px', border: '1px solid black', padding: '5px' }} htmlFor="arrival">Arrival Date</label>
        <input style={{ flex: 1, padding: '5px' }} type="date" id="arrival" />
      </div>

      {/* Room Types */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <label style={{ width: '150px', border: '1px solid black', padding: '5px' }} htmlFor="room">Room Types</label>
        <select style={{ flex: 1, padding: '5px' }} id="room">
          <option value="single">Single</option>
          <option value="double">Double</option>
        </select>
      </div>

      {/* Preferences */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <label style={{ width: '150px', border: '1px solid black', padding: '5px' }}>Preferences</label>
        <div style={{ display: 'flex', gap: '10px' }}>
          <label htmlFor="smoking">Non Smoking</label>
          <input type="checkbox" id="smoking" name="preferences" value="non-smoking" />
          <label htmlFor="internet">Internet</label>
          <input type="checkbox" id="internet" name="preferences" value="internet" />
          <label htmlFor="firm-mattress">Firm Mattress</label>
          <input type="checkbox" id="firm-mattress" name="preferences" value="firm-mattress" />
        </div>
      </div>

      {/* Mode of Payment */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <label style={{ width: '150px', border: '1px solid black', padding: '5px' }} htmlFor="payment">Mode of Payment</label>
        <select style={{ flex: 1, padding: '5px' }} id="payment">
          <option value="credit-card">Credit Card</option>
          <option value="paypak-card">PayPak Card</option>
          <option value="master-card">Master Card</option>
          <option value="cash">Cash</option>
        </select>
      </div>

      {/* Submit Button */}
      <div style={{ textAlign: 'center', marginTop: '10px' }}>
        <button style={{ width: '100%', padding: '10px' }}>Submit</button>
      </div>
    </div>
  );
}

export default Page;

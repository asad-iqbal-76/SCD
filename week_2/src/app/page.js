import React from "react";

const Page = () => {
  return (
    <div className="w-\[600px] border border-black p-3 flex flex-col gap-2">

      {/* Name */}
      <div className="flex items-center gap-3">
        <label htmlFor="name" className="w-\[150px] border border-black p-1">
          Name
        </label>
        <input
          type="text"
          id="name"
          placeholder="Enter Name:"
          className="flex-1 p-1 border border-gray-400"
        />
      </div>

      {/* Email */}
      <div className="flex items-center gap-3">
        <label htmlFor="email" className="w-\[150px] border border-black p-1">
          Email
        </label>
        <input
          type="email"
          id="email"
          placeholder="Enter Email:"
          className="flex-1 p-1 border border-gray-400"
        />
      </div>

      {/* Mobile Number */}
      <div className="flex items-center gap-3">
        <label htmlFor="mobile" className="w-\[150px] border border-black p-1">
          Mobile Number
        </label>
        <input
          type="tel"
          id="mobile"
          placeholder="Enter Mobile Number:"
          className="flex-1 p-1 border border-gray-400"
        />
      </div>

      {/* Arrival Date */}
      <div className="flex items-center gap-3">
        <label htmlFor="arrival" className="w-\[150px] border border-black p-1">
          Arrival Date
        </label>
        <input
          type="date"
          id="arrival"
          className="flex-1 p-1 border border-gray-400"
        />
      </div>

      {/* Room Types */}
      <div className="flex items-center gap-3">
        <label htmlFor="room" className="w-\[150px] border border-black p-1">
          Room Types
        </label>
        <select
          id="room"
          className="flex-1 p-1 border border-gray-400"
        >
          <option value="single">Single</option>
          <option value="double">Double</option>
        </select>
      </div>

      {/* Preferences */}
      <div className="flex items-center gap-3">
        <label className="w-\[150px] border border-black p-1">
          Preferences
        </label>
        <div className="flex gap-3 items-center">
          <label htmlFor="smoking">Non Smoking</label>
          <input type="checkbox" id="smoking" />

          <label htmlFor="internet">Internet</label>
          <input type="checkbox" id="internet" />

          <label htmlFor="firm">Firm Mattress</label>
          <input type="checkbox" id="firm" />
        </div>
      </div>

      {/* Mode of Payment */}
      <div className="flex items-center gap-3">
        <label htmlFor="payment" className="w-\[150px] border border-black p-1">
          Mode of Payment
        </label>
        <select
          id="payment"
          className="flex-1 p-1 border border-gray-400"
        >
          <option value="credit">Credit Card</option>
          <option value="paypak">PayPak Card</option>
          <option value="master">Master Card</option>
          <option value="cash">Cash</option>
        </select>
      </div>

      {/* Submit Button */}
      <div className="mt-3 text-center">
        <button className="w-full p-2 border border-black bg-gray-200 hover:bg-gray-300">
          Submit
        </button>
      </div>

    </div>
  );
};

export default Page;

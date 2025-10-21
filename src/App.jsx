import React, { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({
    serviceProviderName: '',
    typeOfService: '',
    slaHours: '',
    serviceTimeStart: '09:00',
    serviceTimeEnd: '20:00',
    orderDate: '',
    pickingDueDate: ''
  });

  const [results, setResults] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const calculateDelayPicking = () => {
    const {
      slaHours,
      serviceTimeStart,
      orderDate,
      pickingDueDate
    } = formData;

    // Validate required fields
    if (!slaHours || !orderDate || !pickingDueDate) {
      alert('Please fill in all required fields');
      return;
    }

    // Calculate SLA in days
    const slaDays = parseFloat(slaHours) / 17;

    // Parse dates
    const orderDateObj = new Date(orderDate);
    const pickingDueDateObj = new Date(pickingDueDate);

    // Calculate Service Date (Order Date + SLA Days)
    const serviceDate = new Date(orderDateObj);
    serviceDate.setDate(serviceDate.getDate() + slaDays);

    // Parse service time start
    const [hours, minutes] = serviceTimeStart.split(':').map(Number);
    
    // Calculate Earliest Service Time (Service Time Start - 8 minutes)
    const earliestServiceTime = new Date(serviceDate);
    earliestServiceTime.setHours(hours, minutes - 8, 0, 0);

    // Calculate Delay Picking in hours
    const delayPickingMs = earliestServiceTime - pickingDueDateObj;
    const delayPickingHours = delayPickingMs / (1000 * 60 * 60);

    // Round to 2 decimal places
    const delayPickingRounded = Math.round(delayPickingHours * 100) / 100;

    setResults({
      slaDays: Math.round(slaDays * 100) / 100,
      serviceDate: serviceDate.toLocaleDateString(),
      earliestServiceTime: earliestServiceTime.toLocaleString(),
      delayPickingHours: delayPickingRounded
    });
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Delay Picking Calculator
          </h1>
          <p className="text-gray-600">
            Calculate Delay Picking based on service SLA and expected picking due date
          </p>
        </div>

        {/* Main Form Card */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Service Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Service Provider Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Service Provider Name
              </label>
              <input
                type="text"
                name="serviceProviderName"
                value={formData.serviceProviderName}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter service provider name"
              />
            </div>

            {/* Type of Service */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Type of Service
              </label>
              <input
                type="text"
                name="typeOfService"
                value={formData.typeOfService}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter type of service"
              />
            </div>

            {/* SLA Hours */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                SLA (Hours) *
              </label>
              <input
                type="number"
                name="slaHours"
                value={formData.slaHours}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter SLA in hours"
                required
              />
            </div>

            {/* Service Time Start */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Service Time Start
              </label>
              <input
                type="time"
                name="serviceTimeStart"
                value={formData.serviceTimeStart}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Service Time End */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Service Time End
              </label>
              <input
                type="time"
                name="serviceTimeEnd"
                value={formData.serviceTimeEnd}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Order Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Order Date *
              </label>
              <input
                type="datetime-local"
                name="orderDate"
                value={formData.orderDate}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Picking Due Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Picking Due Date *
              </label>
              <input
                type="datetime-local"
                name="pickingDueDate"
                value={formData.pickingDueDate}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          {/* Calculate Button */}
          <div className="mt-6 text-center">
            <button
              onClick={calculateDelayPicking}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Calculate Delay Picking
            </button>
          </div>
        </div>

        {/* Results Card */}
        {results && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Calculation Results</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-md">
                <h3 className="font-medium text-gray-700 mb-2">SLA (Days)</h3>
                <p className="text-2xl font-bold text-blue-600">{results.slaDays}</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-md">
                <h3 className="font-medium text-gray-700 mb-2">Service Date</h3>
                <p className="text-lg font-semibold text-gray-800">{results.serviceDate}</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-md">
                <h3 className="font-medium text-gray-700 mb-2">Earliest Service Time</h3>
                <p className="text-sm text-gray-600">{results.earliestServiceTime}</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-md">
                <h3 className="font-medium text-gray-700 mb-2">Delay Picking</h3>
                <p className="text-2xl font-bold text-red-600">{results.delayPickingHours} hours</p>
              </div>
            </div>

            {/* Formula Reference */}
            <div className="mt-6 p-4 bg-blue-50 rounded-md">
              <h3 className="font-medium text-blue-800 mb-2">Formula Reference</h3>
              <div className="text-sm text-blue-700 space-y-1">
                <p><strong>SLA Days:</strong> SLA Hours ÷ 17</p>
                <p><strong>Service Date:</strong> Order Date + SLA Days</p>
                <p><strong>Earliest Service Time:</strong> Service Time Start - 8 minutes</p>
                <p><strong>Delay Picking:</strong> (Service Date + Earliest Service Time) - Picking Due Date</p>
              </div>
            </div>
          </div>
        )}

        {/* Example */}
        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h3 className="font-medium text-yellow-800 mb-2">Example</h3>
          <div className="text-sm text-yellow-700 space-y-1">
            <p><strong>SLA (Hours):</strong> 120 → <strong>SLA (Days):</strong> 7</p>
            <p><strong>Order Date:</strong> 21 Oct 2025 → <strong>Service Date:</strong> 28 Oct 2025</p>
            <p><strong>Picking Due Date:</strong> 21 Oct 2025 21:00</p>
            <p><strong>Service Time Start:</strong> 09:00</p>
            <p><strong>Delay Picking:</strong> ≈ 155.88 hours</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

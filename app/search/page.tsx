import PageLayout from '@/components/PageLayout'

export default function SearchPage() {
  return (
    <PageLayout
      title="Search Any Vehicle"
      description="Search for any vehicle in India and contact the owner"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Search Vehicle</h2>
          <p className="text-gray-600 mb-6">
            Search for any vehicle in India even without tag. Mask Call them in case of any urgency with their car.
          </p>
          <form className="space-y-6">
            <div>
              <label htmlFor="vehicleNumber" className="block text-sm font-medium text-gray-700 mb-2">
                Vehicle Registration Number
              </label>
              <input
                type="text"
                id="vehicleNumber"
                name="vehicleNumber"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-lg"
                placeholder="Enter vehicle number (e.g., DL 01 AB 1234)"
                required
              />
            </div>
            <div>
              <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">
                State
              </label>
              <select
                id="state"
                name="state"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                required
              >
                <option value="">Select State</option>
                <option value="DL">Delhi</option>
                <option value="UP">Uttar Pradesh</option>
                <option value="MH">Maharashtra</option>
                <option value="KA">Karnataka</option>
                <option value="TN">Tamil Nadu</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold text-lg"
            >
              Search Vehicle
            </button>
          </form>
        </div>

        <div className="bg-primary-50 rounded-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">How Vehicle Search Works</h3>
          <div className="space-y-3 text-gray-600">
            <p>• Enter the vehicle registration number and state</p>
            <p>• Our system will search for the vehicle owner</p>
            <p>• Contact the owner via masked call without revealing your number</p>
            <p>• Perfect for urgent situations like blocked parking or emergency contacts</p>
            <p>• Privacy is maintained for both parties</p>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}


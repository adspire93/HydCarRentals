'use client'

import { useState, useMemo } from 'react'
import rentalData from '../hyderabad_car_rentals_20251115_130801.json'

interface RentalAgency {
  agency_name: string
  google_place_id: string
  full_address: string
  latitude: number
  longitude: number
  city_area: string
  google_rating: number
  user_ratings_total: number
  primary_phone: string
  website: string
  business_status: string
  operating_hours: string
  service_type: string
  vehicle_categories: string
  special_services: string
  features: string
  popular_vehicles: string
  primary_email: string
  alternate_emails: string | null
  alternate_phones: string | null
  whatsapp_number: string | null
  fleet_size: string
  gps_available: string
  insurance_included: string
  '24x7_support': string
  online_booking_available: string
  delivery_pickup_available: string
  quality_score: number
  data_completeness_percent: number
  last_updated: string
  notes: string
}

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState<'rating' | 'name' | 'quality'>('rating')
  const [filterRating, setFilterRating] = useState<number>(0)
  const [selectedAgency, setSelectedAgency] = useState<RentalAgency | null>(null)

  const agencies: RentalAgency[] = rentalData as RentalAgency[]

  const filteredAndSortedAgencies = useMemo(() => {
    let filtered = agencies.filter(agency => {
      const matchesSearch = agency.agency_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           agency.full_address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           agency.vehicle_categories.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesRating = agency.google_rating >= filterRating
      return matchesSearch && matchesRating
    })

    filtered.sort((a, b) => {
      if (sortBy === 'rating') return b.google_rating - a.google_rating
      if (sortBy === 'quality') return b.quality_score - a.quality_score
      return a.agency_name.localeCompare(b.agency_name)
    })

    return filtered
  }, [agencies, searchTerm, sortBy, filterRating])

  const stats = useMemo(() => {
    return {
      total: agencies.length,
      avgRating: (agencies.reduce((sum, a) => sum + a.google_rating, 0) / agencies.length).toFixed(1),
      with24x7: agencies.filter(a => a['24x7_support'] === 'Yes').length,
      withOnlineBooking: agencies.filter(a => a.online_booking_available === 'Yes').length,
    }
  }, [agencies])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-4xl font-bold text-gray-900">🚗 Hyderabad Car Rentals</h1>
          <p className="mt-2 text-gray-600">Comprehensive directory of car rental agencies in Hyderabad</p>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <div className="text-sm font-medium text-gray-600">Total Agencies</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">{stats.total}</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <div className="text-sm font-medium text-gray-600">Avg Rating</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">⭐ {stats.avgRating}</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <div className="text-sm font-medium text-gray-600">24/7 Support</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">{stats.with24x7}</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
            <div className="text-sm font-medium text-gray-600">Online Booking</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">{stats.withOnlineBooking}</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <input
                type="text"
                placeholder="Search by name, address, or vehicle..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'rating' | 'name' | 'quality')}
              >
                <option value="rating">Rating (High to Low)</option>
                <option value="quality">Quality Score</option>
                <option value="name">Name (A-Z)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Min Rating</label>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={filterRating}
                onChange={(e) => setFilterRating(Number(e.target.value))}
              >
                <option value="0">All Ratings</option>
                <option value="4">4+ Stars</option>
                <option value="4.5">4.5+ Stars</option>
                <option value="4.8">4.8+ Stars</option>
              </select>
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-600">
            Showing {filteredAndSortedAgencies.length} of {agencies.length} agencies
          </div>
        </div>

        {/* Agencies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedAgencies.map((agency) => (
            <div
              key={agency.google_place_id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer"
              onClick={() => setSelectedAgency(agency)}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-900 flex-1">{agency.agency_name}</h3>
                  <div className="flex items-center bg-green-100 px-2 py-1 rounded-lg ml-2">
                    <span className="text-green-800 font-bold">⭐ {agency.google_rating}</span>
                  </div>
                </div>

                <div className="text-sm text-gray-600 mb-3">
                  <div className="flex items-center mb-1">
                    <span className="mr-2">📍</span>
                    <span className="line-clamp-2">{agency.full_address}</span>
                  </div>
                  <div className="flex items-center mb-1">
                    <span className="mr-2">📞</span>
                    <span>{agency.primary_phone}</span>
                  </div>
                  {agency.website && (
                    <div className="flex items-center">
                      <span className="mr-2">🌐</span>
                      <a
                        href={agency.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline truncate"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {agency.website}
                      </a>
                    </div>
                  )}
                </div>

                <div className="border-t pt-3 mb-3">
                  <div className="text-xs text-gray-500 mb-2">
                    <strong>Reviews:</strong> {agency.user_ratings_total} | <strong>Quality Score:</strong> {agency.quality_score}/100
                  </div>
                  <div className="text-xs text-gray-700">
                    <strong>Vehicles:</strong> {agency.vehicle_categories}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {agency['24x7_support'] === 'Yes' && (
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">24/7</span>
                  )}
                  {agency.online_booking_available === 'Yes' && (
                    <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">Online Booking</span>
                  )}
                  {agency.delivery_pickup_available === 'Yes' && (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">Delivery</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredAndSortedAgencies.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No agencies found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedAgency && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedAgency(null)}
        >
          <div
            className="bg-white rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">{selectedAgency.agency_name}</h2>
              <button
                onClick={() => setSelectedAgency(null)}
                className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-600">Rating</div>
                  <div className="text-2xl font-bold text-gray-900">⭐ {selectedAgency.google_rating}</div>
                  <div className="text-xs text-gray-500">{selectedAgency.user_ratings_total} reviews</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-600">Quality Score</div>
                  <div className="text-2xl font-bold text-gray-900">{selectedAgency.quality_score}/100</div>
                  <div className="text-xs text-gray-500">{selectedAgency.data_completeness_percent}% complete</div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Contact Information</h3>
                  <p className="text-sm text-gray-700"><strong>Phone:</strong> {selectedAgency.primary_phone}</p>
                  <p className="text-sm text-gray-700"><strong>Email:</strong> {selectedAgency.primary_email}</p>
                  {selectedAgency.website && (
                    <p className="text-sm text-gray-700">
                      <strong>Website:</strong>{' '}
                      <a href={selectedAgency.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                        {selectedAgency.website}
                      </a>
                    </p>
                  )}
                  <p className="text-sm text-gray-700"><strong>Address:</strong> {selectedAgency.full_address}</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Operating Hours</h3>
                  <p className="text-sm text-gray-700">{selectedAgency.operating_hours}</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Services</h3>
                  <p className="text-sm text-gray-700"><strong>Type:</strong> {selectedAgency.service_type}</p>
                  <p className="text-sm text-gray-700"><strong>Special Services:</strong> {selectedAgency.special_services}</p>
                  <p className="text-sm text-gray-700"><strong>Features:</strong> {selectedAgency.features}</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Fleet Information</h3>
                  <p className="text-sm text-gray-700"><strong>Categories:</strong> {selectedAgency.vehicle_categories}</p>
                  <p className="text-sm text-gray-700"><strong>Popular Vehicles:</strong> {selectedAgency.popular_vehicles}</p>
                  <p className="text-sm text-gray-700"><strong>Fleet Size:</strong> {selectedAgency.fleet_size}</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Additional Details</h3>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center">
                      <span className={`w-3 h-3 rounded-full mr-2 ${selectedAgency['24x7_support'] === 'Yes' ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                      24/7 Support
                    </div>
                    <div className="flex items-center">
                      <span className={`w-3 h-3 rounded-full mr-2 ${selectedAgency.online_booking_available === 'Yes' ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                      Online Booking
                    </div>
                    <div className="flex items-center">
                      <span className={`w-3 h-3 rounded-full mr-2 ${selectedAgency.delivery_pickup_available === 'Yes' ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                      Delivery & Pickup
                    </div>
                    <div className="flex items-center">
                      <span className={`w-3 h-3 rounded-full mr-2 ${selectedAgency.gps_available === 'Yes' ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                      GPS Available
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-500">
                    <strong>Status:</strong> {selectedAgency.business_status} | <strong>Last Updated:</strong> {selectedAgency.last_updated}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-600">
          <p>Hyderabad Car Rentals Dashboard - Last updated: November 15, 2025</p>
        </div>
      </footer>
    </div>
  )
}

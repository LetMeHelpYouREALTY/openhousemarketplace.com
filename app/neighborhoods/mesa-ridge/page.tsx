import { Metadata } from 'next'
import { BASE_URL } from '@/lib/metadata-utils'

import Link from 'next/link'
import HyperLocalNeighborhoodPage from '@/components/HyperLocalNeighborhoodPage'
import RelatedNeighborhoods from '@/components/RelatedNeighborhoods'
import PageIndexingEnhancement from '@/components/PageIndexingEnhancement'

export const metadata: Metadata = {
  title: 'Mesa Ridge Summerlin | Homes for Sale with Large Backyards',
  description: 'Find your home in Mesa Ridge, Summerlin West. Discover homes with large backyards, nearby schools, and community amenities in Las Vegas\' premier master-planned community.',
  keywords: 'Mesa Ridge Summerlin, Mesa Ridge homes for sale, homes with large yards, Summerlin schools, Mesa Ridge real estate, Summerlin West homes',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: `${BASE_URL}/neighborhoods/mesa-ridge`,
  },
  openGraph: {
    title: 'Mesa Ridge Summerlin | Homes with Large Backyards',
    description: 'Discover Mesa Ridge, a neighborhood in Summerlin with large backyards and nearby public schools.',
    images: ['/images/mesa-ridge-hero.jpg'],
    url: `${BASE_URL}/neighborhoods/mesa-ridge`,
  }
}

const marketStats = {
  medianPrice: '$725,000',
  daysOnMarket: 35,
  activeListings: 22,
  pricePerSqFt: '$315',
  monthlyChange: '+2.1%'
}

const schools = [
  {
    name: 'Palo Verde High School',
    type: 'Public High School',
    distance: '1.3 miles'
  },
  {
    name: 'Vista Middle School',
    type: 'Public Middle School',
    distance: '0.9 miles'
  },
  {
    name: 'Doral Academy Red Rock',
    type: 'Charter K-12',
    distance: '2.2 miles'
  }
]

const amenities = [
  {
    name: 'Mesa Ridge Park',
    type: 'park',
    distance: 'Within community'
  },
  {
    name: 'Downtown Summerlin',
    type: 'Shopping & Dining',
    distance: '7 minutes'
  },
  {
    name: 'Community Recreation Center',
    type: 'Recreation',
    distance: 'On-site'
  },
  {
    name: 'Walking Paths',
    type: 'Recreation',
    distance: 'Throughout neighborhood'
  }
]

export default function MesaRidgePage() {
  return (
    <>
    <div>
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">About Mesa Ridge Neighborhood in Summerlin</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Mesa Ridge is a Summerlin West neighborhood designed for buyers who value 
              space, community, and outdoor living. This well-planned community features homes with large backyards, 
              nearby public schools, and abundant recreational amenities that make it one of Summerlin's most sought-after 
              neighborhoods in Summerlin West. The combination of spacious lots, open floor plans, and nearby schools 
              makes Mesa Ridge a strong fit for buyers who want yard space in Las Vegas.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              What sets Mesa Ridge apart from other Summerlin neighborhoods is its emphasis on 
              generous outdoor living spaces. Large backyards in Mesa Ridge homes provide room for a patio, garden, 
              play area, or outdoor entertaining space.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              View <Link href="/open-houses" className="text-brand-teal font-semibold hover:underline">Summerlin open houses</Link> this weekend, including homes in Mesa Ridge.
            </p>
            <RelatedNeighborhoods currentSlug="mesa-ridge" className="mb-4" />
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">Real Estate Opportunities in Mesa Ridge</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              The Mesa Ridge real estate market offers excellent opportunities for buyers seeking larger homes in a 
              well-maintained community. With a median home price of $725,000 and homes typically selling 
              within 35 days, Mesa Ridge represents strong value in the Summerlin real estate market. The neighborhood's 
              emphasis on larger lots and backyards means buyers get more outdoor space compared to many other Summerlin 
              neighborhoods.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Properties in Mesa Ridge typically feature open layouts, multiple living spaces, and outdoor areas 
              that extend the living space into the backyard. The neighborhood's consistent design standards help 
              homes maintain their appeal.
            </p>
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">Parks, Trails & Recreation</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Mesa Ridge offers a range of recreational amenities. The neighborhood features its own community recreation center, providing residents with convenient 
              access to fitness facilities, community spaces, and organized activities. Mesa Ridge Park serves as a central 
              gathering place, with playground equipment, open spaces for sports and games, and picnic areas for 
              gatherings and community events.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Walking paths throughout the Mesa Ridge neighborhood connect residents to the broader Summerlin trail system, 
              providing convenient routes for walking, jogging, and biking to Summerlin's wider network of parks 
              and trails.
            </p>
          </div>
        </div>
      </div>
      <HyperLocalNeighborhoodPage
        name="Mesa Ridge Summerlin"
        description="Mesa Ridge is a neighborhood in Summerlin featuring homes with large backyards, nearby schools, and abundant recreational amenities. Mesa Ridge offers larger lots, nearby schools, parks, and easy access to Summerlin's extensive trail system."
        marketStats={marketStats}
        schools={schools}
        amenities={amenities}
        imageUrl="/images/mesa-ridge-hero.jpg"
        realscoutUrl="https://drjanduffy.realscout.com/homesearch/shared-searches/U2hhcmVhYmxlU2VhcmNoTGluay0xMDkzMA=="
      />
    </div>
    <PageIndexingEnhancement path="/neighborhoods/mesa-ridge" />
    </>
  )
}


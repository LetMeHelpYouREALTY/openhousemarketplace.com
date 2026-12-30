import { Metadata } from 'next'
import { BASE_URL } from '@/lib/metadata-utils'

import Link from 'next/link'
import { School, BookOpen, Users, Calendar } from 'lucide-react'
import StructuredData from '@/components/StructuredData'
import PageIndexingEnhancement from '@/components/PageIndexingEnhancement'
import CalendlyPopupLink from '@/components/CalendlyPopupLink'

export const revalidate = 86400 // ISR: revalidate daily

export const metadata: Metadata = {
  title: 'Summerlin West Schools | CCSD Area 2, Private & Charter',
  description: 'Discover public schools in Summerlin West, Las Vegas. Comprehensive guide to CCSD Area 2 schools, private schools, charter schools, and how to check school zoning by address.',
  keywords: 'Summerlin schools, CCSD Area 2, Las Vegas schools, nearby public schools Summerlin, Summerlin West schools, nearby public schools Las Vegas, Summerlin school districts, CCSD Area 2 schools, Summerlin education',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: `${BASE_URL}/schools`,
  },
  openGraph: {
    title: 'Summerlin West Schools | Public, Private & Charter',
    description: 'Explore nearby public schools serving Summerlin West, Las Vegas.',
    images: ['/images/schools-hero.jpg'],
    url: `${BASE_URL}/schools`,
  }
}

export default function SchoolsPage() {
  const schools = [
    {
      name: 'Palo Verde High School',
      type: 'Public High School',
      grades: '9-12',
      enrollment: 2400,
      distance: 'Central Summerlin',
      programs: ['AP Programs', 'Honors', 'Athletics', 'Fine Arts']
    },
    {
      name: 'Doral Academy Red Rock',
      type: 'Charter K-12',
      grades: 'K-12',
      enrollment: 1800,
      distance: 'Red Rock Area',
      programs: ['STEM Focus', 'Gifted & Talented', 'Competitive Sports']
    },
    {
      name: 'Alexander Dawson School',
      type: 'Private K-12',
      grades: 'K-12',
      enrollment: 500,
      distance: 'Red Rock Area',
      programs: ['IB Program', 'College Prep', 'Arts', 'Athletics']
    },
    {
      name: 'Eldorado High School',
      type: 'Public High School',
      grades: '9-12',
      enrollment: 2200,
      distance: 'Eastern Summerlin',
      programs: ['Career & Technical', 'AP', 'Sports']
    }
  ]

  return (
    <>
      <StructuredData 
        type="WebPage"
        data={{
          name: 'Summerlin West Schools | CCSD Area 2, Private & Charter',
          description: 'Discover public schools in Summerlin West, Las Vegas. Comprehensive guide to CCSD Area 2 schools, private schools, and charter schools.',
        }}
      />
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] bg-gradient-to-r from-brand-teal to-brand-plum">
        <div className="absolute inset-0 bg-black bg-opacity-40" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div className="max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Summerlin West Schools
            </h1>
            <p className="text-xl text-gray-200">
              Public, Charter, and Private Schools Near Summerlin West
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Introduction */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Schools Near Summerlin West</h2>
          <p className="text-gray-700 leading-relaxed mb-4 text-lg">
            Summerlin West is served by Clark County School District (CCSD) Area 2 schools, 
            including Palo Verde High School and Eldorado High School, plus charter options such as 
            Doral Academy Red Rock and private schools such as Alexander Dawson School. School 
            assignment depends on the street address, so check zoning with CCSD for any home you consider.
          </p>
        </div>

        {/* School Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {schools.map((school, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{school.name}</h3>
                  <p className="text-gray-600">{school.type}</p>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center text-gray-600">
                  <BookOpen className="h-5 w-5 mr-2 text-brand-teal" />
                  <span>Grades: {school.grades}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Users className="h-5 w-5 mr-2 text-brand-teal" />
                  <span>Enrollment: {school.enrollment.toLocaleString()}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <School className="h-5 w-5 mr-2 text-brand-teal" />
                  <span>Distance: {school.distance}</span>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Programs:</h4>
                <div className="flex flex-wrap gap-2">
                  {school.programs.map((program, pIndex) => (
                    <span
                      key={pIndex}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                    >
                      {program}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CCSD Area 2 */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">CCSD Area 2</h2>
          
          <div className="mb-6">
            <p className="text-gray-700 leading-relaxed mb-4">
              Summerlin West falls within CCSD Area 2. Programs differ by campus; the lists below show 
              program types offered at schools in the area. Check zoning with CCSD for a specific address.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Programs Offered</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• AP and honors courses</li>
                <li>• STEM and arts programs</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Comprehensive Programs</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Extensive extracurricular activities including sports and clubs</li>
                <li>• Advanced placement courses in multiple subjects</li>
                <li>• Career and technical education pathways</li>
                <li>• Gifted and talented programs</li>
                <li>• Special education support services</li>
              </ul>
            </div>
          </div>
        </div>

        {/* School Zones */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">School Zones, Boundaries & Enrollment</h2>
          
          <div className="mb-6">
            <p className="text-gray-700 leading-relaxed mb-4">
              Understanding school boundaries is essential when purchasing real estate in Summerlin West. 
              School zones are determined by your specific address within the community, and boundaries can 
              vary even within the same neighborhood. Working with a knowledgeable Las Vegas real estate agent 
              like Dr. Jan Duffy ensures you understand which schools serve specific properties.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Each zip code area in Summerlin West is served by different combinations of schools. Whether 
              you're looking at properties in zip code 89135, 89138, or 89144, checking the school 
              boundaries shows which schools are zoned for a specific home.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Explore Schools by Zip Code</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Use our detailed zip code pages to explore schools serving specific areas within Summerlin West:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link href="/zip/89135" className="block bg-brand-mint/40 p-4 rounded-lg hover:bg-brand-mint transition-colors">
                <h4 className="font-semibold text-gray-900 mb-2">Zip Code 89135</h4>
                <p className="text-sm text-gray-600">The Ridges, Red Rock Country Club</p>
                <span className="text-brand-teal text-sm mt-2 inline-block">View Schools →</span>
              </Link>
              <Link href="/zip/89138" className="block bg-brand-mint/40 p-4 rounded-lg hover:bg-brand-mint transition-colors">
                <h4 className="font-semibold text-gray-900 mb-2">Zip Code 89138</h4>
                <p className="text-sm text-gray-600">Summerlin Centre, The Trails</p>
                <span className="text-brand-teal text-sm mt-2 inline-block">View Schools →</span>
              </Link>
              <Link href="/zip/89144" className="block bg-brand-mint/40 p-4 rounded-lg hover:bg-brand-mint transition-colors">
                <h4 className="font-semibold text-gray-900 mb-2">Zip Code 89144</h4>
                <p className="text-sm text-gray-600">Sun City Summerlin</p>
                <span className="text-brand-teal text-sm mt-2 inline-block">View Schools →</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Private & Charter Schools */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Private & Charter School Options</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Private Schools in Summerlin West</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Private schools near Summerlin West include Alexander Dawson School, which offers small class 
                sizes and college preparation programs. Private schools require tuition and their own admissions 
                process; contact each school directly.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Charter Schools & Specialized Programs</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Charter schools like Doral Academy Red Rock are public schools with their own curricula, such as 
                STEM education, arts integration, or college preparation. Charter enrollment is separate from 
                address-based zoning; check each school's enrollment process.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Buyers can compare public, charter, and private campuses by address. Check zoning with CCSD 
                for any home you consider.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-brand-teal rounded-lg shadow-md p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Find a Home Near the Schools You Want</h2>
          <p className="text-xl mb-6">We can show you which schools are zoned for a specific address. Check zoning with CCSD.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-block bg-white text-brand-teal px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              Get Started Today
            </Link>
            <CalendlyPopupLink className="inline-flex items-center gap-2 bg-brand-teal hover:bg-brand-plum text-white px-8 py-3 rounded-lg font-bold text-lg transition-colors">
              <Calendar className="h-5 w-5" aria-hidden />
              Schedule a private showing
            </CalendlyPopupLink>
          </div>
        </div>
      </div>
    </div>
    <PageIndexingEnhancement path="/schools" />
    </>
  )
}


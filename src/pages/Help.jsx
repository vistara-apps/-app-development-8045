import React, { useState } from 'react'
import { 
  HelpCircle, 
  Book, 
  MessageCircle, 
  Mail, 
  Phone, 
  ChevronDown, 
  ChevronUp,
  Search
} from 'lucide-react'

const Help = () => {
  const [activeCategory, setActiveCategory] = useState('getting-started')
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedFaqs, setExpandedFaqs] = useState([])

  // Toggle FAQ expansion
  const toggleFaq = (id) => {
    if (expandedFaqs.includes(id)) {
      setExpandedFaqs(expandedFaqs.filter(faqId => faqId !== id))
    } else {
      setExpandedFaqs([...expandedFaqs, id])
    }
  }

  // Help categories
  const categories = [
    { id: 'getting-started', label: 'Getting Started', icon: Book },
    { id: 'photos', label: 'Photo Management', icon: HelpCircle },
    { id: 'claims', label: 'Claims', icon: HelpCircle },
    { id: 'account', label: 'Account & Billing', icon: HelpCircle },
  ]

  // FAQs by category
  const faqs = {
    'getting-started': [
      {
        id: 'gs-1',
        question: 'How do I get started with ClaimSnap AI?',
        answer: 'To get started, simply upload your first insurance photos using the Upload button in the sidebar. Our AI will automatically analyze and tag your photos, making them easy to organize into claims.'
      },
      {
        id: 'gs-2',
        question: 'What file formats are supported?',
        answer: 'ClaimSnap AI supports JPEG, PNG, GIF, BMP, and WebP image formats. For best results, we recommend high-resolution JPEG images taken in good lighting conditions.'
      },
      {
        id: 'gs-3',
        question: 'How accurate is the AI analysis?',
        answer: 'Our AI analysis is highly accurate for most common types of damage. However, in complex cases or unusual damage types, you may need to manually adjust tags or descriptions. The AI improves over time as it learns from more examples.'
      }
    ],
    'photos': [
      {
        id: 'ph-1',
        question: 'How do I annotate my photos?',
        answer: 'To annotate a photo, open it from your photo library and click the "Annotate" button. This will open our annotation tool where you can draw, highlight, add text, and mark specific areas of damage.'
      },
      {
        id: 'ph-2',
        question: 'Can I edit the AI-generated tags?',
        answer: 'Yes, you can edit or add tags to any photo. Simply open the photo and use the tag editing feature to modify existing tags or add new ones.'
      },
      {
        id: 'ph-3',
        question: 'How do I organize my photos?',
        answer: 'Photos are automatically organized by upload date and AI-detected damage type. You can further organize them by adding them to specific claims or using custom tags.'
      }
    ],
    'claims': [
      {
        id: 'cl-1',
        question: 'How do I create a new claim?',
        answer: 'To create a new claim, go to the Claims section and click "Create New Claim". Fill in the basic information about the incident, then you can start adding photos to the claim.'
      },
      {
        id: 'cl-2',
        question: 'How do I generate a claim package?',
        answer: 'To generate a claim package, open the claim and click "Generate Package". You can choose which photos to include and what format you want the package in (PDF, ZIP, etc.).'
      },
      {
        id: 'cl-3',
        question: 'Can I share my claim with my insurance company?',
        answer: 'Yes, after generating a claim package, you can download it or get a shareable link that you can send directly to your insurance company or adjuster.'
      }
    ],
    'account': [
      {
        id: 'ac-1',
        question: 'How do I upgrade to a Pro plan?',
        answer: 'To upgrade to a Pro plan, go to Settings > Subscription and select the Pro plan. You can pay monthly or annually with a credit card or PayPal.'
      },
      {
        id: 'ac-2',
        question: 'What\'s included in the Pro plan?',
        answer: 'The Pro plan includes unlimited photo uploads, advanced AI analysis, automated claim package generation, and premium annotation tools. You also get priority customer support.'
      },
      {
        id: 'ac-3',
        question: 'How do I cancel my subscription?',
        answer: 'To cancel your subscription, go to Settings > Subscription and click "Cancel Subscription". Your Pro features will remain active until the end of your current billing period.'
      }
    ]
  }

  // Filter FAQs based on search query
  const filteredFaqs = searchQuery
    ? Object.values(faqs).flat().filter(faq => 
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : faqs[activeCategory]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-text mb-2">Help & Support</h1>
        <p className="text-base leading-7 text-gray-600">
          Find answers to common questions or contact our support team
        </p>
      </div>
      
      {/* Search */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          placeholder="Search help articles..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      
      {/* Categories */}
      {!searchQuery && (
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category.id}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full border ${
                activeCategory === category.id
                  ? 'bg-primary-50 border-primary-200 text-primary-600'
                  : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
              onClick={() => setActiveCategory(category.id)}
            >
              <category.icon className="w-4 h-4" />
              <span>{category.label}</span>
            </button>
          ))}
        </div>
      )}
      
      {/* FAQs */}
      <div className="space-y-4">
        {searchQuery && filteredFaqs.length === 0 ? (
          <div className="text-center py-8">
            <HelpCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">No results found for "{searchQuery}"</p>
            <p className="text-sm text-gray-400 mt-1">Try a different search term or browse by category</p>
          </div>
        ) : (
          <>
            {searchQuery && (
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Search Results for "{searchQuery}"
              </h2>
            )}
            
            {filteredFaqs.map(faq => (
              <div 
                key={faq.id} 
                className="border border-gray-200 rounded-lg overflow-hidden"
              >
                <button
                  className="w-full flex items-center justify-between p-4 text-left bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={expandedFaqs.includes(faq.id)}
                  aria-controls={`faq-answer-${faq.id}`}
                >
                  <span className="font-medium text-gray-900">{faq.question}</span>
                  {expandedFaqs.includes(faq.id) ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                
                {expandedFaqs.includes(faq.id) && (
                  <div 
                    id={`faq-answer-${faq.id}`}
                    className="p-4 bg-gray-50 border-t border-gray-200"
                  >
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </>
        )}
      </div>
      
      {/* Contact Support */}
      <div className="bg-primary-50 border border-primary-200 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <MessageCircle className="w-5 h-5 mr-2 text-primary-600" />
          Contact Support
        </h2>
        <p className="text-gray-600 mb-6">
          Can't find what you're looking for? Our support team is here to help.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="mailto:support@claimsnap.ai"
            className="flex items-center space-x-3 p-4 bg-white border border-gray-200 rounded-lg hover:border-primary-200 transition-colors"
          >
            <div className="p-2 bg-primary-100 rounded-full">
              <Mail className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Email Support</h3>
              <p className="text-sm text-gray-600">support@claimsnap.ai</p>
            </div>
          </a>
          
          <a
            href="tel:+18005551234"
            className="flex items-center space-x-3 p-4 bg-white border border-gray-200 rounded-lg hover:border-primary-200 transition-colors"
          >
            <div className="p-2 bg-primary-100 rounded-full">
              <Phone className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Phone Support</h3>
              <p className="text-sm text-gray-600">1-800-555-1234</p>
            </div>
          </a>
          
          <a
            href="#"
            className="flex items-center space-x-3 p-4 bg-white border border-gray-200 rounded-lg hover:border-primary-200 transition-colors"
          >
            <div className="p-2 bg-primary-100 rounded-full">
              <MessageCircle className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Live Chat</h3>
              <p className="text-sm text-gray-600">Available 9am-5pm ET</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  )
}

export default Help


import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const analyzeImage = async (imageUrl) => {
  try {
    // For demo purposes, we'll simulate AI analysis
    // In production, you'd use the actual OpenAI API
    
    if (!import.meta.env.VITE_OPENAI_API_KEY) {
      // Simulate AI analysis for demo
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const demoAnalysis = {
        tags: ['damage', 'property', 'interior', 'residential'],
        damageType: ['Water Damage', 'Fire Damage', 'Storm Damage', 'Vandalism'][Math.floor(Math.random() * 4)],
        severity: ['Minor', 'Moderate', 'Severe'][Math.floor(Math.random() * 3)],
        description: 'Visible damage to property requiring assessment and potential repair.',
        estimatedValue: `$${(Math.random() * 10000 + 500).toFixed(0)}`,
      }
      
      return demoAnalysis
    }

    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Analyze this insurance claim photo and provide:
              1. Relevant tags (comma-separated)
              2. Type of damage (if any)
              3. Severity level (Minor/Moderate/Severe)
              4. Brief description
              5. Estimated repair value
              
              Format as JSON with keys: tags, damageType, severity, description, estimatedValue`
            },
            {
              type: "image_url",
              image_url: {
                url: imageUrl
              }
            }
          ]
        }
      ],
      max_tokens: 500,
    })

    const analysis = JSON.parse(response.choices[0].message.content)
    return {
      tags: analysis.tags.split(',').map(tag => tag.trim()),
      damageType: analysis.damageType,
      severity: analysis.severity,
      description: analysis.description,
      estimatedValue: analysis.estimatedValue,
    }
  } catch (error) {
    console.error('OpenAI analysis failed:', error)
    throw error
  }
}
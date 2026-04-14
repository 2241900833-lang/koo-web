// src/app/components/ProductFeatures.tsx

export default function ProductFeatures() {
  const features = [
    {
      name: 'AI Subtitle Word Capture',
      description:
        'Intelligently extracts new vocabulary directly from video subtitles, making learning effortless.',
      icon: (
        <svg
          className="h-6 w-6 text-indigo-600"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9.75 17L9 20l-1 1h8l-1-1-1.25-3M15 10V5.75a2.25 2.25 0 00-2.25-2.25H11.5A2.25 2.25 0 009.25 5.75V10m-3 0h6m-6 0c0 2.209-1.791 4-4 4H4m10-4c0 2.209 1.791 4 4 4h2M9 20l-4.5-4.5C2.201 13.593 1 11.236 1 8.75 1 5.042 4.042 2 7.75 2h8.5C19.958 2 23 5.042 23 8.75c0 2.486-1.191 4.843-3.5 6.75L15 20"
          />
        </svg>
      ),
    },
    {
      name: 'One-Click Vocabulary Saving',
      description:
        'Instantly save unfamiliar words to your personalized vocabulary list with a single click.',
      icon: (
        <svg
          className="h-6 w-6 text-indigo-600"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M5 13l4 4L19 7"
          />
        </svg>
      ),
    },
    {
      name: 'Smart Review System',
      description:
        'Reinforce your learning with spaced repetition, ensuring long-term retention of new words.',
      icon: (
        <svg
          className="h-6 w-6 text-indigo-600"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 6.253v13m0-13C10.832 5.477 9.207 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.793 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.793 5 16.5 5s3.332.477 4.5 1.253v13C19.832 18.477 18.207 18 16.5 18s-3.332.477-4.5 1.253"
          />
        </svg>
      ),
    },
  ]

  return (
    <section className="py-16 bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">
          Powerful Features to Accelerate Your Learning
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.name} className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-50 mx-auto mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.name}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

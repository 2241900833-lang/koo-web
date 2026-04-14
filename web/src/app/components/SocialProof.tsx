// src/app/components/SocialProof.tsx

export default function SocialProof() {
  const testimonials = [
    {
      name: 'Alex R.',
      title: 'Language Learner',
      quote:
        `Koo has transformed how I am learning new languages. Capturing words directly from my favorite shows is a game-changer!`,
    },
    {
      name: 'Sophia L.',
      title: 'Polyglot',
      quote:
        'The smart review system is incredibly effective. I am retaining vocabulary like never before.',
    },
    {
      name: 'Ben K.',
      title: 'Student',
      quote:
        'Finally, a tool that makes learning from native content seamless and fun. Highly recommend!',
    },
  ]

  return (
    <section className="py-16 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-12">
          Join Learners Worldwide
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="bg-gray-50 p-6 rounded-lg shadow-md">
              <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
              <p className="font-semibold text-gray-900">{testimonial.name}</p>
              <p className="text-sm text-gray-500">{testimonial.title}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 text-lg text-gray-600 font-semibold">
          Trusted by thousands of language learners worldwide.
        </p>
      </div>
    </section>
  )
}

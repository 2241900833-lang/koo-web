import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'

export default async function DashboardPage() {
  const supabase = createServerComponentClient({ cookies })
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    // This case should ideally be handled by middleware.ts redirecting unauthenticated users.
    // However, as a fallback or if middleware is not perfectly configured, we can still show a message or redirect.
    // For now, let's assume middleware handles it.
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <p className="text-xl font-medium text-gray-900">Please log in to view your dashboard.</p>
      </div>
    )
  }

  const { data: userWords, error } = await supabase
    .from('user_words')
    .select('*')
    .eq('user_id', user.id)

  if (error) {
    console.error('Error fetching user words:', error)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <p className="text-xl font-medium text-red-600">Error loading words. Please try again.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h2 className="text-center text-3xl font-extrabold text-gray-900">
            Welcome to your Dashboard, {user.email}!
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Here are the words you&apos;ve saved:
          </p>
        </div>

        {userWords && userWords.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userWords.map((wordItem) => (
              <div key={wordItem.id} className="bg-white shadow-md rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{wordItem.word}</h3>
                <p className="text-gray-600 mb-4">{wordItem.context}</p>
                {wordItem.video_url && (
                  <a
                    href={wordItem.video_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:text-indigo-800 text-sm"
                  >
                    Source Video
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-600 text-lg">
            You haven&apos;t saved any words yet. Start learning!
          </p>
        )}

        <div className="mt-8 text-center">
          {/* Logout functionality might be better placed in a client component, e.g., a Navbar or a separate button component */}
          {/* For now, we will remove the direct logout button from here, assuming it's in a Navbar or will be added to a client-side component. */}
          {/* If a client-side logout is needed on this page, it would require a separate client component. */}
        </div>
      </div>
    </div>
  )
}

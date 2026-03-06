import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <h1 className="text-4xl font-bold text-[#cbd5e1] mb-4">TrainerFlow</h1>
      <p className="text-[#718096] mb-8 text-center max-w-md">
        A modern client management and training platform for personal trainers and fitness professionals.
      </p>
      <div className="flex gap-4">
        <Link
          href="/dashboard"
          className="px-6 py-3 bg-[#a78bfa] text-[#1a1f2e] rounded-lg font-medium hover:bg-[#7c3aed] transition-colors"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  )
}

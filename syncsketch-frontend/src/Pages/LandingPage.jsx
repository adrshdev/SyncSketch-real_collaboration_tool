import { Link, useNavigate } from "react-router-dom";

const LandingPage = () => {

  const navigate = useNavigate();

  return(
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="flex justify-between items-center p-6 border-b border-gray-700">
        <h1 className="text-2xl font-bold">SyncSketch</h1>
        <div className="space-x-4">
          <Link to={'/auth'} className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-500 transition">Login</Link>
          <Link to={'/auth'} className="px-4 py-2 bg-green-600 rounded hover:bg-green-500 transition">SignUp</Link>
        </div>
      </header>
      {/* Hero Section */}
      <section className="text-center py-24 px-6">
        <h2 className="text-4xl font-bold mb-4">Collaborate Visually in Real Time</h2>
        <p className="text-gray-400 max-w-xl mx-auto mb-8">Create named boards, invite your team, and draw ideas together in real-time - all from your browser</p>
        <button className="px-6 py-3 bg-purple-600 hover:bg-purple-500 rounded-lg font-semibold" onClick={() => navigate('/signup')}>Get Started Free</button>
        <div className="mt-8">
          <button className="text-sm underline text-gray-400 hover:text-gray-200" onClick={() => navigate('/board/demo')}>Just give a Try</button>
        </div>
      </section>
      {/* Features */}
      <section className="bg-gray-800 py-16 px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-xl font-bold mb-2">Named Boards</h3>
            <p className="text-gray-400">Create boards with custom names to organize your ideas and team projects</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">Real-Time Collaboration</h3>
            <p className="text-gray-400">Work together in real-time with smooth, socket-powered canvas updates</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">Workspace Dashboard</h3>
            <p className="text-gray-400">Access your boards anytime with a dedicated dashboard for admins and collaborators.</p>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="text-center text-sm text-gray-600 py-6 border-t border-gray-700">
        © {new Date().getFullYear()} SyncSketch. All rights reserved.
      </footer>
    </div>
  )
};

export default LandingPage
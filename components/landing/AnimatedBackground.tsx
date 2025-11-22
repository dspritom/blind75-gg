export default function AnimatedBackground() {
    return (
        <div className="pointer-events-none fixed inset-0 z-0">
            {/* Gradient Orb 1 */}
            <div
                className="blob-animate absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-gradient-to-r from-indigo-600/30 to-purple-600/30 blur-3xl"
                style={{ animationDelay: '0s' }}
            />

            {/* Gradient Orb 2 */}
            <div
                className="blob-animate absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-gradient-to-r from-purple-600/30 to-pink-600/30 blur-3xl"
                style={{ animationDelay: '7s' }}
            />

            {/* Gradient Orb 3 */}
            <div
                className="blob-animate absolute left-1/2 top-1/2 h-96 w-96 rounded-full bg-gradient-to-r from-blue-600/20 to-indigo-600/20 blur-3xl"
                style={{ animationDelay: '14s' }}
            />
        </div>
    );
}

import { useState } from 'react';

function Form({ onAddBookmark }) {
    const [name, setName] = useState('');
    const [url, setUrl] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!name.trim() || !url.trim()) return;

        onAddBookmark({ name, url });
        
        // Reset form
        setName('');
        setUrl('');
    };

    return (
        <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Name Input */}
            <div className="space-y-2">
                <label 
                    htmlFor="name" 
                    className="block text-white font-medium text-sm tracking-wide"
                >
                    📝 Bookmark Name
                </label>
                <input 
                    type="text" 
                    id="name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter a memorable name..."
                    className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 hover:bg-white/25"
                />
            </div>

            {/* URL Input */}
            <div className="space-y-2">
                <label 
                    htmlFor="url" 
                    className="block text-white font-medium text-sm tracking-wide"
                >
                    🔗 Website URL
                </label>
                <input 
                    type="url" 
                    id="url" 
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com"
                    className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 hover:bg-white/25"
                />
            </div>

            {/* Submit Button */}
            <button 
                type="submit"
                className="w-full mt-6 px-6 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 hover:from-purple-600 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-white/50"
            >
                ✨ Add Bookmark
            </button>
        </form>
    );
}

export default Form;

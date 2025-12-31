function List({ bookmarks, onDelete }) {
    if (!bookmarks || bookmarks.length === 0) {
        return (
            <div className="mt-8 text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <p className="text-white/60">No bookmarks yet. Add one above! ✨</p>
            </div>
        );
    }

    return (
        <div className="mt-8 space-y-4">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                📂 Your Bookmarks
                <span className="text-xs font-normal bg-white/20 px-2 py-1 rounded-full">{bookmarks.length}</span>
            </h2>
            <div className="space-y-3">
                {bookmarks.map((bookmark) => (
                    <div 
                        key={bookmark._id}
                        className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 transition-all duration-300 hover:bg-white/20 hover:scale-[1.02] flex items-center justify-between"
                    >
                        <div className="flex-1 min-w-0 mr-4">
                            <h3 className="text-white font-semibold truncate group-hover:text-amber-300 transition-colors">
                                {bookmark.name}
                            </h3>
                            <a 
                                href={bookmark.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-blue-200 text-sm truncate block hover:text-blue-100 hover:underline transition-colors mt-0.5"
                            >
                                {bookmark.url}
                            </a>
                        </div>
                        
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                             <a 
                                href={bookmark.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="p-2 bg-blue-500/20 rounded-lg text-blue-300 hover:bg-blue-500 hover:text-white transition-all"
                                title="Visit Website"
                            >
                                ↗
                            </a>
                            <button
                                onClick={() => onDelete && onDelete(bookmark._id)}
                                className="p-2 bg-red-500/20 rounded-lg text-red-300 hover:bg-red-500 hover:text-white transition-all"
                                title="Delete Bookmark"
                            >
                                🗑️
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default List;
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ auth, books, filters }) {
    const [searchTerm, setSearchTerm] = useState(filters.search || '');

    const handleFilter = (params) => {
        router.get(route('books.index'), params, {
            preserveState: true, preserveScroll: true, replace: true,
        });
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        handleFilter({ search: searchTerm });
    };

    const clearFilters = () => {
        setSearchTerm('');
        router.get(route('books.index'));
    };

    const hasActiveFilters = filters.search || filters.author_id || filters.publisher_id || filters.genre_id;

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-light text-xl text-gray-800">Електронний Каталог</h2>}
        >
            <Head title="Каталог" />

            {/* Фон: Градієнт світлий */}
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-10">
                <div className="max-w-6xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* --- ВЕРХНЯ ПАНЕЛЬ (Пошук) --- */}
                    <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-sm mb-8 border border-white/50">
                        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                            
                            <div className="flex-1 w-full">
                                <form onSubmit={handleSearchSubmit} className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <span className="text-gray-400 group-focus-within:text-blue-500 transition">🔍</span>
                                    </div>
                                    <input 
                                        type="text"
                                        className="block w-full pl-10 pr-3 py-3 border-gray-200 rounded-xl leading-5 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition sm:text-sm"
                                        placeholder="Пошук за назвою книги, автором..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </form>
                            </div>

                            {hasActiveFilters && (
                                <button 
                                    onClick={clearFilters}
                                    className="px-6 py-3 bg-red-50 text-red-600 rounded-xl text-sm font-medium hover:bg-red-100 transition shadow-sm"
                                >
                                    ✕ Очистити фільтри
                                </button>
                            )}
                        </div>
                    </div>

                    {/* --- СПИСОК (Horizontal Rows style) --- */}
                    {books.length === 0 ? (
                        <div className="bg-white p-12 rounded-3xl shadow-sm text-center">
                            <div className="text-6xl mb-4">📂</div>
                            <p className="text-gray-500 text-lg">Записів не знайдено.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {books.map((book) => (
                                <div key={book.id} className="group bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 flex flex-col md:flex-row gap-6 relative overflow-hidden">
                                    
                                    {/* Кольорова смужка зліва */}
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 group-hover:w-2 transition-all"></div>

                                    {/* Ліва частина: Основна інфо */}
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-xl font-bold text-gray-800 tracking-tight group-hover:text-blue-600 transition">
                                                {book.title}
                                            </h3>
                                            <div className="flex gap-1">
                                                {book.genres.map(genre => (
                                                    <button
                                                        key={genre.id}
                                                        onClick={() => handleFilter({ genre_id: genre.id })}
                                                        className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold transition
                                                            ${filters.genre_id == genre.id 
                                                                ? 'bg-blue-600 text-white border-blue-600' 
                                                                : 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100'}
                                                        `}
                                                    >
                                                        {genre.name}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
                                            {book.description}
                                        </p>

                                        {/* Мета-дані в рядку */}
                                        <div className="flex flex-wrap items-center gap-6 text-sm">
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <span className="bg-gray-100 p-1.5 rounded-md text-gray-500">✍️</span>
                                                <button onClick={() => handleFilter({ author_id: book.author.id })} className="hover:text-blue-600 font-medium transition underline decoration-dotted">
                                                    {book.author.name} {book.author.surname}
                                                </button>
                                            </div>

                                            <div className="flex items-center gap-2 text-gray-600">
                                                <span className="bg-gray-100 p-1.5 rounded-md text-gray-500">🏢</span>
                                                {book.publisher ? (
                                                    <button onClick={() => handleFilter({ publisher_id: book.publisher.id })} className="hover:text-blue-600 font-medium transition underline decoration-dotted">
                                                        {book.publisher.name}
                                                    </button>
                                                ) : <span className="italic text-gray-400">Не вказано</span>}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Права частина: Кнопка дії (Декоративна) */}
                                    <div className="flex items-center justify-end md:border-l md:pl-6 border-gray-100">
                                        <button className="w-full md:w-auto px-5 py-2.5 rounded-lg bg-gray-900 text-white text-sm font-medium hover:bg-blue-600 transition shadow-md active:scale-95">
                                            Відкрити
                                        </button>
                                    </div>

                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
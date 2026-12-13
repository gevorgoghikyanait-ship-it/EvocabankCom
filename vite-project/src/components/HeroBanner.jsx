export default function HeroSection() {
    return (
        <section className="relative bg-black text-white rounded-bl-[100px] overflow-hidden pt-16 pb-8 px-8 md:px-16">
            {/* Հիմնական 2 սյունակ՝ ձախում տեքստ, աջում 3D նկար */}
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
                
                {/* Ձախ հատված */}
                <div className="max-w-xl space-y-6 z-10">
                    <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                        Կարճ հեռախոսահամար՝ 8444
                    </h1>

                    <p className="text-gray-300 text-sm md:text-base">
                        Բարի գալուստ, Evocabank: Մենք սպասում ենք Ձեր զանգին...
                    </p>

                    <div className="pt-2">
                        <button className="bg-white text-black text-sm font-semibold px-7 py-3 rounded-full cursor-pointer hover:bg-gray-200 transition">
                            Իմանալ ավելին
                        </button>
                    </div>
                </div>

                {/* Աջ հատված՝ 8444 3D նկարը */}
                <div className="relative flex justify-center md:justify-end">
                    {/* Հետևի մանուշակագույն լուսավորության էֆեկտ */}
                    <div className="absolute w-72 h-72 bg-purple-600/30 rounded-full blur-3xl"></div>
                    
                    <img
                        src="/8444.png"
                        alt="Կարճ հեռախոսահամար 8444"
                        className="relative w-80 md:w-[460px] h-auto object-contain"
                    />
                </div>
            </div>

            {/* Ներքևի սլայդերի կառավարման հատված՝ սլաքներ և կետիկներ */}
            <div className="mt-14 flex items-center justify-center gap-6 text-gray-400">
                {/* Ձախ սլաք */}
                <button className="hover:text-white transition cursor-pointer">
                    ←
                </button>

                {/* Կետիկներ (dots) */}
                <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                    <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                    <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                    <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                    <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                    <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                    <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                    <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                    <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                    <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                </div>

                {/* Աջ սլաք */}
                <button className="hover:text-white transition cursor-pointer">
                    →
                </button>
            </div>

            {/* Աջ ներքևի անկյան կլոր հեռախոսի կոճակը */}
            <button className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-purple-200 text-purple-700 flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 transition z-50">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.07 21 3 13.93 3 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
                </svg>
            </button>
        </section>
    )
}
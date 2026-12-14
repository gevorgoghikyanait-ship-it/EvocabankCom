import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="px-6 py-3">
            {/* 1-ին տող */}
            <div className="flex justify-between items-center gap-8 whitespace-nowrap text-sm">
                <div className="flex gap-6">
                    <Link to="/" className="text-purple-600 font-semibold cursor-pointer">Անհատ</Link>
                    <p className="cursor-pointer">Բիզնես</p>
                    <Link to="/instant-payments" className="cursor-pointer hover:text-purple-600 transition">
                        Ակնթարթային վճարումներ
                    </Link>
                    <p className="cursor-pointer">Մեր մասին</p>
                    <p className="cursor-pointer">Նորություններ</p>
                    <p className="cursor-pointer">Բլոգ</p>
                    <p className="cursor-pointer">Կարիերա</p>
                </div>

                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-6 cursor-pointer text-purple-600 font-semibold">
                        <p>Առցանց հայտեր v</p>
                        <p>Հետադարձ կապ v</p>
                    </div>

                    <div className="flex items-center gap-5 text-black">
                        {/* 1. Location Pin */}
                        <button className="cursor-pointer hover:opacity-70 transition">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
                            </svg>
                        </button>

                        <button className="cursor-pointer hover:opacity-70 transition">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z" />
                            </svg>
                        </button>

                        <button className="cursor-pointer hover:opacity-70 transition">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="2" y1="12" x2="22" y2="12" />
                                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                            </svg>
                        </button>

                        <button className="cursor-pointer hover:opacity-70 transition">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                        </button>

                        <button className="cursor-pointer hover:opacity-70 transition">
                            <svg className="w-6 h-5" viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                                <line x1="2" y1="3" x2="22" y2="3" />
                                <line x1="8" y1="10" x2="22" y2="10" />
                                <line x1="2" y1="17" x2="22" y2="17" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

       
            <div className="flex justify-between items-center mt-8">
                <div className="flex items-center gap-8">
                    <Link to="/">
                        <img
                            className="w-10 h-auto cursor-pointer shrink-0"
                            src="https://play-lh.googleusercontent.com/X-B1V8E9BAqoWsTVodP7YL4vn0WQrCqobObR_vzedTvGlGQ6wj8cKhFRFxX32Ik9MkxmkI-Xed51fp4RBzRTzg=w240-h480-rw"
                            alt="Evocabank logo"
                        />
                    </Link>

                    <div className="flex items-center gap-6 whitespace-nowrap text-sm">
                        <p className="font-semibold cursor-pointer">Վարկեր</p>
                        <p className="cursor-pointer hover:text-purple-600 transition">Քարտեր</p>
                        <p className="cursor-pointer hover:text-purple-600 transition">Ավանդներ</p>
                        <p className="cursor-pointer hover:text-purple-600 transition">Հաշիվներ</p>
                        <p className="cursor-pointer hover:text-purple-600 transition">Փոխանցումներ</p>
                        <p className="cursor-pointer hover:text-purple-600 transition">Արժեթղթեր</p>
                        <p className="cursor-pointer hover:text-purple-600 transition">EvocaSALARY</p>
                        <p className="cursor-pointer hover:text-purple-600 transition">EvocaTOUCH</p>
                    </div>
                </div>
                <div className="mr-44">
                    <button className="bg-purple-600 text-white text-sm font-semibold px-5 py-2 rounded-full cursor-pointer hover:bg-purple-700 transition">
                        EvocaONLINE
                    </button>
                </div>
            </div>
        </header>
    )
}
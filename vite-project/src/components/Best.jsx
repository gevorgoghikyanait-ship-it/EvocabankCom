export default function BestOfEvoca() {
    return (
        <section className="relative w-full bg-white py-16 px-6 md:px-16 overflow-hidden">
            <div className="relative max-w-7xl mx-auto bg-[#56009b] text-white rounded-[40px] md:rounded-[70px] pt-12 pb-16 px-6 md:px-12 overflow-hidden shadow-xl">
                
                <div className="relative z-10 flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10">
                    
                    <div className="w-full lg:w-[35%]"></div>

                    <div className="w-full lg:w-[35%] flex justify-start items-center lg:self-center">
    <img 
        src="https://www.evoca.am/images-cache/histories/1/16448252170155/450x330.png" 
        alt="Evocabank" 
        className="w-64 md:w-80 lg:w-full max-w-[340px] h-auto object-contain"
    />
</div>

                    <div className="w-full lg:w-[65%] space-y-8">
                        <h2 className="text-2xl md:text-4xl font-bold tracking-tight">
                            Լավագույնը Evocabank-ից
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white text-black rounded-2xl p-6 shadow-md min-h-[170px]">
                                <p>Evoca Digital քարտ</p>
                              <p> <br />Evoca Digital քարտն արդեն հասանելի է <br /> EvocaTOUCH հավելվածով։ <br /> Ակտիվացրու այն հիմա և ընտրիր <br /> քո սիրելի դիզայնը։</p>
                            </div>
                            <div className="bg-white text-black rounded-2xl p-6 shadow-md min-h-[170px]">
                            <p>Evoca Gift card</p>
                            <p> <br />Գնիր Evoca Gift Card, և լավագույն նվերը <br /> կլինի քոնը Քարտը հարմար է բոլոր առիթների համար:</p>
                            </div>
                            <div className="bg-white text-black rounded-2xl p-6 shadow-md min-h-[170px]">
                                <p>EvocaTouch 2</p>
                                <p> <br />EvocaTOUCH-ը պարզապես բանկային հավելված չէ, <br /> վստահ ենք՝ այն քեզ համար դառնալու է ապրելակերպ։</p>
                            </div>
                            <div className="bg-white text-black rounded-2xl p-6 shadow-md min-h-[170px]">
                                <p>Արագ online վճարումներ</p>
                                <p> <br />Կատարիր քո ընթացիկ վճարումները Evocabank-ի online <br /> տերմինալի միջոցով՝ պարզ և արագ: <br /> Այն հասանելի է 24/7:</p>
                            </div>

                        </div>
                    </div>
                </div>
                <div className="absolute bottom-0 right-0 w-44 h-24 bg-white rounded-tl-[60px] pointer-events-none hidden lg:block"></div>
            </div>

            
        </section>
    );
}
export default function BiometricBanner() {
    return (
        <section className="relative bg-white py-16 px-8 md:px-16 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between gap-12">
                <div className="w-full md:w-1/2 flex justify-center">
                    <img
                        src="https://www.evoca.am/img/temp/biometric/face1.png"
                        alt="Բիոմետրիկ նույնականացում"
                        className="w-80 md:w-[460px] h-auto object-contain"
                    />
                </div>

                {/* Աջ սյունակ՝ վերնագիր, տեքստ և QR կոդ իրար տակ (աղջկա կողքը) */}
<div className="w-full md:w-1/2 md:pt-8 space-y-4">
    <h1 className="text-2xl md:text-4xl font-bold text-[#3b0b59] leading-tight">
        Դարձիր Evocabank-ի հաճախորդ բիոմետրիկ նույնականացմամբ
    </h1>

    <p className="text-gray-700 text-sm md:text-base max-w-lg">
        Սկանավորի՛ր QR կոդը, ներբեռնի՛ր EvocaTOUCH հարմարավետ հավելվածը, ստեղծի՛ր քո հաշիվը և ստացիր քարտ
    </p>

    <img
        src="https://www.evoca.am/img/biometric-section-QR-Code.png"
        alt="EvocaTOUCH QR կոդ"
        className="w-40 h-40 object-contain pt-2"
    />
     <p className="text-gray-700 text-sm md:text-base max-w-lg ml-4 md:ml-8">Իմանալ ավելին</p>
</div>

            </div>
        </section>
    )
}
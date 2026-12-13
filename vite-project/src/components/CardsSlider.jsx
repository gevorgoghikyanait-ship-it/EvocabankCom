export default function BiometricBanner() {
  return (
    <div className="ml-36 mr-20 flex items-center gap-20 py-10">

      <div className="shrink-0">
        <img 
          src="https://www.evoca.am/images-cache/cards/1/1714986642953/415x261.png" 

          className="w-56 h-auto object-contain"
        />
        <img
          src="https://www.evoca.am/images-cache/cards/1/17404717644263/415x261.png" 
          className="w-56 h-auto object-contain mt-[10px]"
        />
        <img
          src="https://www.evoca.am/images-cache/cards/1/17485032554482/415x261.png" 
          className="w-56 h-auto object-contain mt-[10px]"
        />
      </div>
      <div className="flex-1 flex justify-center items-center">
        <img
          src="https://www.evoca.am/images-cache/cards/1/17767720288483/415x261.png"
          alt="Main Card"
          className="w-[440px] h-auto object-contain drop-shadow-2xl"
        />
      </div>
      <div className="flex-1 max-w-md">
        <h2 className="text-4xl font-bold text-[#2b2b2b] mb-6">
          Arca-UnionPay
        </h2>

        <p className="text-[#4a4a4a] text-base leading-relaxed mb-5">
          Պետք չէ ընտրություն կատարել լոկալ և միջազգային քարտերի միջև:
        </p>

        <p className="text-[#4a4a4a] text-base leading-relaxed mb-9">
          <span className="text-[#5e00d6] font-medium">Evoca</span>-ն միավորում է{' '}
          <strong className="font-semibold text-[#2b2b2b]">Arca</strong> ազգային և{' '}
          UnionPay միջազգային վճարային համակարգերի հնարավորությունները մեկ քարտում՝ թողարկելով{' '}
          <a href="#" className="text-[#5e00d6] font-medium hover:underline">
            Arca-UnionPay քարտը
          </a>:
        </p>

        <button className="bg-[#5e00d6] hover:bg-[#4c00ad] transition-colors text-white font-semibold text-base px-12 py-3.5 rounded-full cursor-pointer">
          Մանրամասն
        </button>
      </div>

    </div>
  )
}
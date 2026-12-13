export default function Header() {
    return (
        <div> <h1 className="text-2xl md:text-3xl font-bold text-[#2b2b2b] mb-6 ml-130">
  Վերջին նորությունները
</h1> 

<div className="flex justify-start ml-80 gap-20">
  <img
    src="https://www.evoca.am/images-cache/news/1/17969885898033/439x320.png"
    alt="Նորություն"
    className="w-48 md:w-56 h-auto rounded-xl object-cover"
  />
  <img
    src="https://www.evoca.am/images-cache/news/1/17961257371195/439x320.png"
    alt="Նորություն"
    className="w-48 md:w-56 h-auto rounded-xl object-cover"
  />

  <img
    src="https://www.evoca.am/images-cache/news/1/17956961881212/439x320.png"
    alt="Նորություն"
    className="w-48 md:w-56 h-auto rounded-xl object-cover"
  />
</div>

<div>
    <p className="ml-80 ">Կենսակերպ
Evocabank-ի <br /> 350+ աշխատակից ավարտել <br /> է AI գրագիտության…</p>

<p className="ml-155 -mt-15"> Evocabank-ը և EIB-ն ստորագրել <br /> են 20 մլն եվրոյի պայմանագիր</p>

<p className="ml-232 -mt-15">Evocabank-ը ստացել է ISO/IEC <br /> 27001:2022 միջազգային հավաստագիր</p>
</div>
</div>

    )
}
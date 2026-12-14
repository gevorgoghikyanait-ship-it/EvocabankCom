export default function BestOfEvoca() {
  return (
    <div className="w-full py-10 px-4">
      <div className="max-w-xl mx-auto flex flex-col items-center text-center">
        <img
          src="https://media.istockphoto.com/id/1360181877/vector/3d-render-stars-isolated-on-white-background-3d-cartoon-icon-of-five-star-for-mobile-app-and.jpg?s=612x612&w=0&k=20&c=89kvWolbOvUQFcjVPveb_IVcztSXhatZTkWXza3dp-Y="
          alt="5 աստղ"
          className="w-36 sm:w-44 h-auto mix-blend-multiply mb-4"
        />

        <p className="text-sm sm:text-base text-[#2b2b2b] leading-relaxed">
          Գերազանց սպասարկում, ընտիր ու հավես անձնակազմ <br />
          Ազատության մասնաճյուղում։ Վարկային <br />
          բաժնից շատ շնորհակալ եմ, վարկս… <br />
          <br />
          <span className="font-medium">Նունե Գևորգյան</span>
        </p>

        <div className="relative w-full h-24 mt-2">
          {/* Ձախ ձեռք */}
          <img
            src="https://www.evoca.am/img/reviews/hand1.png"
            alt="Ձախ ձեռք"
            className="w-20 sm:w-24 h-auto absolute left-4 sm:left-10 -top-2 animate-[bounce_3.5s_ease-in-out_infinite]"
          />

          {/* Աջ ձեռք */}
          <img
            src="https://www.evoca.am/img/reviews/hand2.png"
            alt="Աջ ձեռք"
            className="w-20 sm:w-24 h-auto absolute right-4 sm:right-10 -top-2 animate-[bounce_3s_ease-in-out_infinite]"
          />
        </div>
      </div>
    </div>
  );
}
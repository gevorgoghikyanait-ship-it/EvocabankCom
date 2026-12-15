export default function InstantPayments() {
  return (
    <section className="w-full bg-[#f4f1f8] py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-[#2b2b2b] text-center mb-12">
          Գլխավոր
        </h1>

        <div className="flex flex-wrap justify-center gap-6">
          <div className="w-56 bg-white rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition cursor-pointer min-h-[210px]">
            <img
              src="https://resource.evoca.am/images/WebPayment/evoca.png"
              alt="EVOCABANK"
              className="w-40 h-40 object-contain mb-5"
            />
            <p className="text-sm font-semibold text-[#56009b]">EVOCABANK</p>
          </div>

          <div className="w-56 bg-white rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition cursor-pointer min-h-[210px]">
            <img
              src="https://resource.evoca.am/images/WebPayment/international.png"
              alt="EVOCABANK"
              className="w-40 h-40 object-contain mb-5"
            />
            <p className="text-sm font-semibold text-[#56009b]"> Միջազգային <br /> բջջային <br /> օպերատորներ</p>
          </div>

           <div className="w-56 bg-white rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition cursor-pointer min-h-[210px]">
            <img
              src="https://resource.evoca.am/images/WebPayment/utility.png"
              alt="EVOCABANK"
              className="w-40 h-40 object-contain mb-5"
            />
            <p className="text-sm font-semibold text-[#56009b]">Կոմունալ <br /> վճարումներ</p>
          </div>

         <div className="w-56 bg-white rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition cursor-pointer min-h-[210px]">
            <img
              src="https://resource.evoca.am/images/WebPayment/internettv.png"
              alt="EVOCABANK"
              className="w-40 h-40 object-contain mb-5"
            />
            <p className="text-sm font-semibold text-[#56009b]"> Ինտերնետ և TV</p>
          </div>

               <div className="w-56 bg-white rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition cursor-pointer min-h-[210px]">
            <img
              src="https://resource.evoca.am/images/WebPayment/roadpolice.png"
              alt="EVOCABANK"
              className="w-40 h-40 object-contain mb-5"
            />
            <p className="text-sm font-semibold text-[#56009b]">ՃՈ վճարներ</p>
          </div>

          <div className="w-56 bg-white rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition cursor-pointer min-h-[210px]">
            <img
              src="https://resource.evoca.am/images/WebPayment/loan.png"
              alt="EVOCABANK"
              className="w-40 h-40 object-contain mb-5"
            />
            <p className="text-sm font-semibold text-[#56009b]">Վարկային <br /> կազմակերպությու <br />ններ</p>
          </div>

            <div className="w-56 bg-white rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition cursor-pointer min-h-[210px]">
            <img
              src="https://resource.evoca.am/images/WebPayment/event.png"
              alt="EVOCABANK"
              className="w-40 h-40 object-contain mb-5"
            />
            <p className="text-sm font-semibold text-[#56009b]">Միջոցառումներ </p>
          </div>


        </div>
      </div>
    </section>
  );
}
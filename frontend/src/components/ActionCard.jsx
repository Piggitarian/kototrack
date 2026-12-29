const ActionCard = ({ title, subtitle, buttonText, bgClass , image, imageAlt}) => {
  return (
    <div className={`flex items-center justify-between gap-4 rounded-2xl p-6 text-zinc-950 ${bgClass}`}>
        {/* CHILD 1 — LEFT SIDE: stacked vertically with flex-col */}
            <div className="flex flex-col items-start gap-3">
              {/* text */}
              <div>
                <h2 className="text-xl font-bold">{title}</h2>
                <p className="mt-1 text-sm text-zinc-800">{subtitle}</p>
              </div>
              {/* button part */}
              <button className="mt-2 rounded-xl bg-[#121214] px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 whitespace-nowrap" type="button" cursor-pointer>
                {buttonText}
              </button>
            </div>
        {/* CHILD 2 — RIGHT SIDE: artwork box */}
            <img
        src={image}
        alt={imageAlt}
        className="h-24 w-24 shrink-0 object-contain sm:h-28 sm:w-28"
         />
    </div>
  );
};

export default ActionCard;
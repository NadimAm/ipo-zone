'use client';

import { formatDateToDay, MonthYear } from '@/utils/sortByDate'
import { motion } from 'framer-motion';
import WatchButton from './watchbutton';


export default function IpoCard({ ipo, onClick, onRemove, watchlist,status,hideStatus }) {



  return (
    <motion.div
      layout
      className="bg-white border   border-gray-200 rounded-lg shadow-md hover:shadow-lg cursor-pointer p-4 max-w-sm w-full"
      onClick={onClick}
    >
      <div>
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800">{ipo.SYMBOL}</h2>
            <p className="text-gray-600 text-md font-bold">{ipo.COMPANY}</p>
            <p className="text-md text-gray-400 mt-1">{formatDateToDay(ipo.Open)} - {formatDateToDay(ipo.Close)} {MonthYear(ipo.Open)} </p>
          </div>
          { !hideStatus && <span className="text-xs font-medium bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
            {ipo.Status || status }
          </span>}
        </div>
        <div className='flex justify-between   text-gray-600 text-sm mt-3 '>
          <div className='text-center mt-1 leading-relaxed'>Price Range<br />{ipo.PRICERANGE || ipo["OfferPrice()"] || ipo.Price || "NA"}</div>
          <div className='text-center mt-1 leading-relaxed'>GMP<br />
            <span className={
              parseFloat(ipo.GMP) > 0 ? "text-green-500"
                : parseFloat(ipo.GMP) < 0 ? "text-red-500"
                  : "text-gray-400"
            } >  {ipo.GMP}</span></div>
          <div className='text-center mt-1 leading-relaxed'>Subscription<br />{ipo.Sub}</div>
        </div>

      </div>
      <div className='flex justify-center items-center mt-4'>
        <div className="">
          <WatchButton ipo={ipo} onRemove={onRemove} watchlist={watchlist} />
        </div></div>

    </motion.div>
  );
}


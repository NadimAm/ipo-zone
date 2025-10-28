'use client'

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatDateToDay, MonthYear } from '@/utils/sortByDate';
import Link from 'next/link';

export default function ExpandedCard({ ipo, onClose ,hideCheckButton }) {
  const cardRef = useRef();


  useEffect(() => {
    const handleClickOutside = (e) => {
      if (cardRef.current && !cardRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);
  

  return (
    <AnimatePresence>
      {ipo && (
        <>
          {/* Backdrop with blur only */}
          <motion.div
            className="fixed inset-0 z-40 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />

          {/* Fullscreen modal card */}
          <motion.div
            ref={cardRef}
            className="fixed top-1/2 left-1/2 z-50 w-full max-w-sm md:max-w-xl  bg-white rounded-2xl shadow-xl p-6 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}

          >
            <h2 className="text-2xl font-bold text-gray-800 mb-1">{ipo.COMPANY}</h2>
            <p className="text-gray-500 text-sm mb-4">{ipo.SYMBOL}</p>

            <div className="grid grid-cols-1 gap-4 gap-y-4 text-sm text-gray-700">
              <div className='flex justify-between'><div className="font-medium">📅 Open Date:</div> <div>{formatDateToDay(ipo.Open) || 'N/A'} {MonthYear(ipo.Open)}</div> </div>
              <div className='flex justify-between'><div className="font-medium">📅 Close Date:</div><div> {formatDateToDay(ipo.Close) || 'N/A'} {MonthYear(ipo.Close)} </div></div>
              <div className='flex justify-between'><div className="font-medium">📅 Date of Anouncement:</div> <div>{formatDateToDay(ipo.BoADt) || 'N/A'} {MonthYear(ipo.BoADt)} </div></div>
              <div className='flex justify-between'><div className="font-medium">📈 Listing Date:</div><div> {formatDateToDay(ipo.Listing) || 'N/A'} {MonthYear(ipo.Listing)}</div></div>
              <div className='flex justify-between'><div className="font-medium">💼 Lot Size:</div><div> {ipo.Lot || 'N/A'}</div></div>
              <div className='flex justify-between'><div className="font-medium">💸 Price Range:</div> <div>{ipo.PRICERANGE || ipo["OfferPrice()"] || ipo.Price || 'N/A'}</div></div>
              <div className='flex justify-between'><div className="font-medium">🔥 GMP:</div> <div className={parseFloat(ipo.GMP) > 0 ? "text-green-400" : parseFloat(ipo.GMP) < 0 ? "text-red-500" : "text-gray-700"}>{ipo.GMP || 'N/A'}</div></div>
              <div className='flex justify-between'><div className="font-medium">📊 Issue Size :</div><div> {ipo.IPOSize || 'N/A'} Cr</div></div>
              <div className='flex justify-between'><div className="font-medium">📊 Subscription:</div><div> {ipo.Sub || 'N/A'}</div></div>
            </div>
            {!hideCheckButton && <div className='flex justify-center'>
              <Link href={{
                pathname: "/status",
                query: { ipo: ipo?.COMPANY }, // 👈 Pass IPO name dynamically
              }}>
                <button disabled={ipo?.Status?.trim().toLowerCase() !== "allotted"}
                  className={` mt-4 w-20 h-10 bg-blue-500
             text-white rounded-sm shadow-sm font-semibold
              ${ipo?.Status?.trim().toLowerCase() === "allotted"
                      ? "bg-blue-500 text-white cursor-pointer hover:bg-blue-600"
                      : "bg-gray-300 text-gray-600 cursor-not-allowed"}
             `}>Check</button></Link></div>}

          </motion.div>
        </>
      )}
    </AnimatePresence>

  );
}

{/* <IpoCheckButton uid={uid}  ipo={ipo}/> */ }

"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <div className='flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 to-amber-50 p-6'>
      <div className='w-full max-w-4xl rounded-2xl bg-white/80 backdrop-blur-sm p-8 shadow-sm ring-1 ring-gray-200'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 items-center'>
          {/* Illustration column */}
          <div className='flex items-center justify-center'>
            <motion.div
              initial={{ y: -10 }}
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className='relative'
              aria-hidden
            >
              {/* Cartoon angry baby as an inline SVG for crispness */}
              <svg
                width='320'
                height='320'
                viewBox='0 0 320 320'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
                className='drop-shadow-2xl'
                role='img'
                aria-label='Angry cartoon baby illustration'
              >
                <defs>
                  <linearGradient id='skin' x1='0' x2='1'>
                    <stop offset='0%' stopColor='#FFD9C7' />
                    <stop offset='100%' stopColor='#FFC6A8' />
                  </linearGradient>
                  <linearGradient id='cheek' x1='0' x2='1'>
                    <stop offset='0%' stopColor='#FFB3B3' />
                    <stop offset='100%' stopColor='#FFA3A3' />
                  </linearGradient>
                </defs>

                {/* head */}
                <motion.circle
                  cx='160'
                  cy='140'
                  r='90'
                  fill='url(#skin)'
                  stroke='#F0A07A'
                  strokeWidth='2'
                />

                {/* tuft of hair */}
                <motion.path
                  d='M150 60 C150 48 170 48 168 64 C186 54 170 78 150 68'
                  fill='#2B1E14'
                />

                {/* eyebrows (angry) */}
                <motion.path
                  d='M110 120 C130 110 140 108 152 116'
                  stroke='#2B1E14'
                  strokeWidth='6'
                  strokeLinecap='round'
                  fill='none'
                  transform-origin='120 120'
                />
                <motion.path
                  d='M208 116 C196 108 186 110 170 118'
                  stroke='#2B1E14'
                  strokeWidth='6'
                  strokeLinecap='round'
                  fill='none'
                  transform-origin='200 120'
                />

                {/* eyes (squinty angry) */}
                <motion.path
                  d='M128 140 q12 12 24 0'
                  stroke='#1B1B1B'
                  strokeWidth='4'
                  strokeLinecap='round'
                  fill='none'
                />
                <motion.path
                  d='M188 140 q12 12 24 0'
                  stroke='#1B1B1B'
                  strokeWidth='4'
                  strokeLinecap='round'
                  fill='none'
                />

                {/* nose */}
                <motion.path
                  d='M162 150 q-4 8 0 12'
                  stroke='#B8795F'
                  strokeWidth='3'
                  strokeLinecap='round'
                  fill='none'
                />

                {/* mouth (angry pout) */}
                <motion.path
                  d='M124 176 C148 200 192 200 216 176 C196 190 164 190 124 176'
                  fill='#8A3F3F'
                />

                {/* cheeks */}
                <motion.circle
                  cx='110'
                  cy='160'
                  r='12'
                  fill='url(#cheek)'
                  opacity='0.95'
                />
                <motion.circle
                  cx='230'
                  cy='160'
                  r='12'
                  fill='url(#cheek)'
                  opacity='0.95'
                />

                {/* steam puffs to show anger */}
                <motion.g
                  initial={{ x: 0, opacity: 0 }}
                  animate={{ x: [0, -6, 0], opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6 }}
                >
                  <ellipse
                    cx='90'
                    cy='80'
                    rx='10'
                    ry='6'
                    fill='#EEE'
                    opacity='0.9'
                  />
                  <ellipse
                    cx='80'
                    cy='70'
                    rx='6'
                    ry='4'
                    fill='#EEE'
                    opacity='0.85'
                  />
                </motion.g>

                <motion.g
                  initial={{ x: 0, opacity: 0 }}
                  animate={{ x: [0, 6, 0], opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6, delay: 0.3 }}
                >
                  <ellipse
                    cx='250'
                    cy='88'
                    rx='10'
                    ry='6'
                    fill='#EEE'
                    opacity='0.9'
                  />
                  <ellipse
                    cx='262'
                    cy='76'
                    rx='6'
                    ry='4'
                    fill='#EEE'
                    opacity='0.85'
                  />
                </motion.g>

                {/* body (simple) */}
                <motion.ellipse
                  cx='160'
                  cy='250'
                  rx='110'
                  ry='48'
                  fill='#DCEFFF'
                />

                {/* arms (crossed angry) */}
                <motion.path
                  d='M88 220 C120 200 132 210 160 218'
                  stroke='#FFD9C7'
                  strokeWidth='20'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <motion.path
                  d='M232 220 C200 200 188 210 160 218'
                  stroke='#FFD9C7'
                  strokeWidth='20'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />

                {/* little foot stamps (animated) */}
                <motion.circle
                  cx='120'
                  cy='300'
                  r='8'
                  fill='#FFD9C7'
                  animate={{ y: [0, 6, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                />
                <motion.circle
                  cx='200'
                  cy='300'
                  r='8'
                  fill='#FFD9C7'
                  animate={{ y: [0, 6, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8, delay: 0.1 }}
                />
              </svg>

              {/* animated angry border */}
              <motion.div
                className='absolute -inset-2 rounded-2xl pointer-events-none'
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.6, 0] }}
                transition={{ repeat: Infinity, duration: 2.2 }}
              />
            </motion.div>
          </div>

          {/* Text column */}
          <div>
            <h1 className='text-7xl font-extrabold text-gray-800'>404</h1>
            <h2 className='mt-2 text-2xl font-semibold text-gray-700'>
              Oops — page not found
            </h2>
            <p className='mt-4 text-gray-600 max-w-md'>
              The little one is furious and stomped on the map. The page you’re
              looking for got lost in the tantrum. Try heading back home or
              exploring the rest of the site.
            </p>

            <div className='mt-6 flex gap-3 '>
              <Button asChild>
                <Link href='/'>Go Home</Link>
              </Button>

              <motion.a
                href='/contact'
                className='inline-flex text-foreground bg-background items-center rounded-lg px-4 py-2 text-sm font-medium ring-1 ring-gray-200'
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
              >
                Report a bug
              </motion.a>
            </div>

            <div className='mt-8 flex items-center gap-3 text-sm text-gray-500'>
              <svg className='w-5 h-5' viewBox='0 0 24 24' fill='none'>
                <path
                  d='M12 2v6'
                  stroke='#4B5563'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                />
                <path
                  d='M5 8c1.8-2 4-4 7-4s5.2 2 7 4'
                  stroke='#4B5563'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                />
              </svg>
              <span>If you think this is a mistake, contact support.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

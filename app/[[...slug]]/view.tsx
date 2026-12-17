'use client';
import dynamic from 'next/dynamic';
export default dynamic(() => import("../../src/site-view"), {ssr: false});

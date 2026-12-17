'use client';
import React from 'react';
import App from './App';
import './index.css';
import { websiteInfo } from './data/website/info';
export default function SiteView() {
  return <div id="root"><React.StrictMode>
    <App />
  </React.StrictMode></div>;
}

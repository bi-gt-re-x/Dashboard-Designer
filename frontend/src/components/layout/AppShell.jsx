import {useState, useEffect} from 'react';

import LeftSidebar from './LeftSidebar';
import TopBar from './TopBar';
import PageContainer from './PageContainer';

export default function AppShell({}) {
  return (
    <div className="app">
      <LeftSidebar />
        
      <TopBar />

      <main className="main">
        <PageContainer />
      </main>
    </div>
  )
}

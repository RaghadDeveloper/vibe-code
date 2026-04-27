'use client';

import Sidebar from '@/Sidebar';
import Canvas from '@/Canvas';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex h-screen w-full bg-gray-50 dark:bg-neutral-950">
      <Sidebar />
      <div className="flex-1 flex flex-col relative">
        {/* Quick Navigation Bar */}
        <div className="absolute top-14 right-6 z-30 flex gap-2">
          <Link
            href="/workflows"
            className="px-3 py-1.5 bg-gray-600 hover:bg-gray-700 text-white rounded text-sm font-medium transition-colors"
            title="View saved workflows and history"
          >
            📋 Workflows
          </Link>
        </div>
        <Canvas />
      </div>
    </div>
  );
}

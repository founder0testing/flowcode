'use client';

import FlowEditor from '@/components/FlowEditor';

export default function EditorPage() {
  return (
    <div className="h-screen flex flex-col">
      <header className="border-b bg-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
          <h1 className="text-xl font-bold text-gray-900">FlowCode</h1>
        </div>
        <div className="text-sm text-gray-600">
          Double-click canvas to add nodes • Click node to delete
        </div>
      </header>
      <FlowEditor />
    </div>
  );
}

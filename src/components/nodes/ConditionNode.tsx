import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

export default memo(({ data }: NodeProps) => {
  return (
    <div className="relative">
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
      <div className="px-6 py-3 shadow-lg bg-yellow-50 border-2 border-yellow-400 min-w-[150px] transform rotate-45">
        <div className="text-sm font-mono text-gray-800 transform -rotate-45 text-center">
          {data.label}
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
      <Handle type="source" position={Position.Right} id="true" className="w-3 h-3" />
      <Handle type="source" position={Position.Left} id="false" className="w-3 h-3" />
    </div>
  );
});

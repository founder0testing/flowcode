import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

export default memo(({ data }: NodeProps) => {
  return (
    <div className="px-4 py-2 shadow-lg rounded-lg bg-purple-50 border-2 border-purple-400 min-w-[150px]">
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
      <div className="text-sm font-mono text-gray-800">{data.label}</div>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
      <Handle type="source" position={Position.Right} id="continue" className="w-3 h-3" />
    </div>
  );
});

'use client';

import { useCallback, useState } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Node,
  Edge,
  BackgroundVariant,
  NodeTypes,
} from 'reactflow';
import 'reactflow/dist/style.css';

import CodeNode from './nodes/CodeNode';
import ConditionNode from './nodes/ConditionNode';
import LoopNode from './nodes/LoopNode';

const nodeTypes: NodeTypes = {
  code: CodeNode,
  condition: ConditionNode,
  loop: LoopNode,
};

const initialNodes: Node[] = [
  {
    id: '1',
    type: 'code',
    data: { label: 'Start: main()' },
    position: { x: 250, y: 50 },
  },
];

const initialEdges: Edge[] = [];

let nodeId = 2;

export default function FlowEditor() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNodeType, setSelectedNodeType] = useState<'code' | 'condition' | 'loop'>('code');

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onPaneDoubleClick = useCallback(
    (event: React.MouseEvent) => {
      const reactFlowBounds = (event.target as HTMLElement).getBoundingClientRect();
      const position = {
        x: event.clientX - reactFlowBounds.left - 75,
        y: event.clientY - reactFlowBounds.top - 20,
      };

      const newNode: Node = {
        id: `node-${nodeId++}`,
        type: selectedNodeType,
        position,
        data: {
          label: selectedNodeType === 'code'
            ? 'function()'
            : selectedNodeType === 'condition'
            ? 'if condition'
            : 'for loop'
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [selectedNodeType, setNodes]
  );

  const onNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      // Delete node on click
      setNodes((nds) => nds.filter((n) => n.id !== node.id));
      setEdges((eds) => eds.filter((e) => e.source !== node.id && e.target !== node.id));
    },
    [setNodes, setEdges]
  );

  const onDownload = useCallback(() => {
    const dataStr = JSON.stringify({ nodes, edges }, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = 'flowchart.json';

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  }, [nodes, edges]);

  return (
    <div className="flex-1 relative">
      {/* Toolbar */}
      <div className="absolute top-4 left-4 z-10 bg-white rounded-lg shadow-lg p-3 space-y-2">
        <div className="text-xs font-semibold text-gray-700 mb-2">Node Type</div>
        <button
          onClick={() => setSelectedNodeType('code')}
          className={`w-full px-3 py-2 text-sm rounded ${
            selectedNodeType === 'code'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          📝 Code
        </button>
        <button
          onClick={() => setSelectedNodeType('condition')}
          className={`w-full px-3 py-2 text-sm rounded ${
            selectedNodeType === 'condition'
              ? 'bg-yellow-500 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          ❓ Condition
        </button>
        <button
          onClick={() => setSelectedNodeType('loop')}
          className={`w-full px-3 py-2 text-sm rounded ${
            selectedNodeType === 'loop'
              ? 'bg-purple-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          🔁 Loop
        </button>

        <div className="border-t pt-2 mt-3">
          <button
            onClick={onDownload}
            className="w-full px-3 py-2 text-sm bg-green-600 text-white rounded hover:bg-green-700"
          >
            💾 Export
          </button>
        </div>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onPaneDoubleClick={onPaneDoubleClick}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        fitView
      >
        <Controls />
        <MiniMap />
        <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
      </ReactFlow>
    </div>
  );
}

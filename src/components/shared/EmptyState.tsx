import React from "react";

interface EmptyStateProps {
  message: string;
}

export function EmptyState({ message }: EmptyStateProps) {
  return (
    <div className="text-center py-12 bg-white/5 border border-white/10 rounded-2xl p-6 text-zinc-500 text-sm font-mono">
      {message}
    </div>
  );
}

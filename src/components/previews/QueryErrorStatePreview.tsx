import { QueryErrorState } from '@ailu-ui/react';
import { useState } from 'react';

export function QueryErrorStatePreview() {
  const [retrying, setRetrying] = useState(false);

  return (
    <div className="flex w-full max-w-md flex-col divide-y divide-border rounded-2xl border border-border">
      <QueryErrorState
        kind="network"
        isRetrying={retrying}
        onRetry={() => {
          setRetrying(true);
          setTimeout(() => setRetrying(false), 1200);
        }}
      />
      <QueryErrorState kind="forbidden" onRetry={() => {}} />
      <QueryErrorState
        error={new Error('ECONNREFUSED 127.0.0.1:5432')}
        kind="server"
        showDetails
        onRetry={() => {}}
      />
    </div>
  );
}

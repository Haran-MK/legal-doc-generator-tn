import { useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';

/**
 * Input form for requesting an optional custom clause suggestion.
 */
export default function CustomClauseForm({ isLoading, onGenerate }) {
  const [prompt, setPrompt] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!prompt.trim()) {
      setError('Please describe the additional condition you would like to include.');
      return;
    }
    setError('');
    onGenerate(prompt.trim());
  };

  return (
    <Card>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="custom-clause-input"
            className="block text-base font-semibold text-text-primary"
          >
            What additional condition would you like to include?
          </label>
          <p className="mt-0.5 text-xs text-text-secondary">
            Optional custom clauses require your explicit acceptance and never
            replace mandatory template clauses.
          </p>
        </div>

        <div>
          <textarea
            id="custom-clause-input"
            rows={3}
            value={prompt}
            onChange={(e) => {
              setPrompt(e.target.value);
              if (error) setError('');
            }}
            placeholder="Example: No pets are allowed in the rental property."
            aria-invalid={Boolean(error)}
            className={`block w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-text-primary placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
              error
                ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                : 'border-slate-300 focus:border-secondary-blue focus:ring-secondary-blue/20'
            }`}
          />
          {error && (
            <p role="alert" className="mt-1.5 text-xs text-red-600">
              {error}
            </p>
          )}
        </div>

        <div className="flex justify-end">
          <Button type="submit" variant="secondary" disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{isLoading ? 'Generating...' : 'Generate Suggestion'}</span>
          </Button>
        </div>
      </form>
    </Card>
  );
}

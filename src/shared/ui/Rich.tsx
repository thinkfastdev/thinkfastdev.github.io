import { Fragment } from 'react';

export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split('`').map((part, i) =>
        i % 2 ? (
          <code key={i}>{part}</code>
        ) : (
          <Fragment key={i}>
            {part.split('**').map((bit, j) => (j % 2 ? <strong key={j}>{bit}</strong> : <Fragment key={j}>{bit}</Fragment>))}
          </Fragment>
        ),
      )}
    </>
  );
}

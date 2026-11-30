export const blockNonNumericalChars = (
  event: React.KeyboardEvent<HTMLDivElement>
) => ['e', 'E', '+', '-'].includes(event.key) && event.preventDefault();
